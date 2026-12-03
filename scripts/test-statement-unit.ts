/**
 * Synthetic cases for the bank statement parser: Swiss separators, German S/H suffixes,
 * dates written with month names (Revolut / Wise style), signed single column, labels
 * that look like totals. Run: npm run test:statement
 */
import assert from 'node:assert/strict';
import { parseStatement, type TextItem } from '../lib/statement/parse';

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.error(`  FAIL ${name}\n`, e);
    process.exitCode = 1;
  }
}

/** A page: each row is a list of [x, text]; rows go from the top down. Right-aligned amounts end at `x`. */
function page(rows: ([number, string] | [number, string, 'r'])[][]): TextItem[] {
  const items: TextItem[] = [];
  rows.forEach((row, i) => {
    const y = 780 - i * 16;
    for (const [x, str, align] of row) {
      const width = str.length * 5;
      items.push({ str, x: align === 'r' ? x - width : x, y, width, height: 10 });
    }
  });
  return items;
}

const ops = (rows: Parameters<typeof page>[0]) => parseStatement([page(rows)]);

test('Swiss apostrophe separators 1\'234.56', () => {
  const r = ops([
    [[40, 'Datum'], [120, 'Text'], [380, 'Belastung', 'r'], [470, 'Gutschrift', 'r']],
    [[40, '03.01.2026'], [120, 'Miete Januar'], [380, "1'850.00", 'r']],
    [[40, '15.01.2026'], [120, 'Lohn'], [470, "12'345.60", 'r']],
    [[40, '20.01.2026'], [120, 'Migros Zuerich'], [380, '87.35', 'r']],
  ]);
  assert.equal(r.operations.length, 3);
  assert.deepEqual(r.operations.map((o) => [o.debit, o.credit]), [[1850, null], [null, 12345.6], [87.35, null]]);
});

test('German S/H suffixes: S = debit, H = credit', () => {
  const r = ops([
    [[40, 'Buchungstag'], [120, 'Verwendungszweck'], [480, 'Betrag', 'r']],
    [[40, '02.02.2026'], [120, 'Miete'], [480, '1.234,56 S', 'r']],
    [[40, '05.02.2026'], [120, 'Gehalt'], [480, '2.500,00 H', 'r']],
    [[40, '07.02.2026'], [120, 'Rewe'], [480, '43,10 S', 'r']],
  ]);
  assert.equal(r.operations.length, 3);
  assert.deepEqual(r.operations.map((o) => [o.debit, o.credit]), [[1234.56, null], [null, 2500], [43.1, null]]);
});

test('German short dates TT.MM. without year', () => {
  const r = ops([
    [[40, 'Datum'], [120, 'Text'], [380, 'Soll', 'r'], [470, 'Haben', 'r']],
    [[40, '03.02.'], [120, 'Strom'], [380, '65,00', 'r']],
    [[40, '28.02.'], [120, 'Gutschrift Erstattung'], [470, '12,40', 'r']],
  ]);
  assert.equal(r.operations.length, 2);
  assert.equal(r.operations[0].debit, 65);
  assert.equal(r.operations[1].credit, 12.4);
});

test('textual dates, day first (Revolut FR: 8 janv. 2026)', () => {
  const r = ops([
    [[40, 'Date'], [150, 'Description'], [400, 'Argent sortant', 'r'], [480, 'Argent entrant', 'r']],
    [[40, '8 janv. 2026'], [150, 'Boulangerie Paul'], [400, '3,20 €', 'r']],
    [[40, '9 févr. 2026'], [150, 'Virement de Marc'], [480, '120,00 €', 'r']],
  ]);
  assert.equal(r.operations.length, 2);
  assert.deepEqual(r.operations.map((o) => o.date), ['08/01/2026', '09/02/2026']);
  assert.equal(r.operations[0].debit, 3.2);
  assert.equal(r.operations[1].credit, 120);
});

test('textual dates, month first (Wise: Mar 8, 2026) and Dutch (1 mei)', () => {
  const en = ops([
    [[40, 'Date'], [150, 'Description'], [400, 'Money out', 'r'], [480, 'Money in', 'r']],
    [[40, 'Mar 8, 2026'], [150, 'Coffee shop'], [400, '4.50', 'r']],
    [[40, 'Mar 9, 2026'], [150, 'Client payment'], [480, '1,200.00', 'r']],
  ]);
  assert.deepEqual(en.operations.map((o) => o.date), ['08/03/2026', '09/03/2026']);
  assert.deepEqual(en.operations.map((o) => [o.debit, o.credit]), [[4.5, null], [null, 1200]]);
  const nl = ops([
    [[40, 'Datum'], [150, 'Omschrijving'], [400, 'Af', 'r'], [480, 'Bij', 'r']],
    [[40, '1 mei 2026'], [150, 'Albert Heijn'], [400, '12,34', 'r']],
    [[40, '2 mei 2026'], [150, 'Salaris'], [480, '2.000,00', 'r']],
  ]);
  assert.deepEqual(nl.operations.map((o) => o.date), ['01/05/2026', '02/05/2026']);
  assert.equal(nl.operations[1].credit, 2000);
});

test('one signed column: -75,00 / +1 500,00', () => {
  const r = ops([
    [[40, 'Date'], [120, 'Libellé'], [480, 'Montant', 'r']],
    [[40, '03/10'], [120, 'Carte Auchan'], [480, '-75,00', 'r']],
    [[40, '04/10'], [120, 'Virement salaire'], [480, '+1 500,00', 'r']],
  ]);
  assert.equal(r.operations.length, 2);
  assert.deepEqual(r.operations.map((o) => [o.debit, o.credit]), [[75, null], [null, 1500]]);
});

test('a merchant named "Total ..." is an operation, "Total des opérations" is not', () => {
  const r = ops([
    [[40, 'Date'], [120, 'Libellé'], [380, 'Débit', 'r'], [470, 'Crédit', 'r']],
    [[40, '01/08/2026'], [120, 'Total Nb000727 Kalken'], [380, '0,90 €', 'r']],
    [[40, '02/08/2026'], [120, 'TOTAL'], [380, '40,00 €', 'r']],
    [[120, 'Total des opérations'], [380, '40,90 €', 'r'], [470, '0,00 €', 'r']],
  ]);
  assert.equal(r.operations.length, 2);
  assert.equal(r.operations[0].debit, 0.9);
});

test('an amount written inside the label is not a movement', () => {
  const r = ops([
    [[40, 'Date'], [120, 'Libellé'], [420, 'Débit', 'r'], [500, 'Crédit', 'r']],
    [[40, '06/10/2026'], [120, 'CARTE MICROSOFT XBOX 6,99 EUR'], [420, '6,99 €', 'r']],
  ]);
  assert.equal(r.operations.length, 1);
  assert.equal(r.operations[0].debit, 6.99);
});

console.log(`\n${passed} passed`);
