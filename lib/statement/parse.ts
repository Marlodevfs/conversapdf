/**
 * Bank statement parser. Pure functions, no DOM and no PDF.js import, so it
 * can be tested in Node (scripts/test-statement.ts) and runs in the browser.
 *
 * Input: the text items of each page with their coordinates (PDF space: x to
 * the right, y upwards). Output: operations with Date, Label, Debit, Credit.
 *
 * Steps: 1. group items into lines (Y tolerance) 2. merge neighbouring items
 * into cells 3. keep the lines that start with a date and carry an amount
 * 4. attach continuation lines to the operation above 5. split amounts into
 * debit / credit (column headers, then sign, then X clusters, then keywords).
 */

export interface TextItem {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Operation {
  date: string;
  label: string;
  debit: number | null;
  credit: number | null;
}

export type ColumnMethod = 'headers' | 'sign' | 'position' | 'keywords' | 'none';

export interface ParseOptions {
  /** Max distance on Y (PDF units, about px) for two items to share a line. */
  yTolerance: number;
}

export interface ParseResult {
  operations: Operation[];
  /** How debit and credit were told apart (shown to the user). */
  method: ColumnMethod;
  /** Lines that looked like operations but had no usable amount, or the opposite. */
  skipped: number;
  /** Rows of other tables (SEPA details, fee summaries) left out because they repeat or differ from the main table. */
  ignored: number;
}

export const DEFAULT_OPTIONS: ParseOptions = { yTolerance: 3 };

// ---------------------------------------------------------------- lines

interface Cell {
  text: string;
  x0: number;
  x1: number;
}

interface Line {
  y: number;
  height: number;
  cells: Cell[];
  page: number;
}

/** Groups the items of one page into lines, top to bottom, cells left to right. */
export function buildLines(items: TextItem[], page: number, tolerance: number): Line[] {
  const real = items.filter((i) => i.str.trim() !== '');
  const sorted = real.slice().sort((a, b) => b.y - a.y || a.x - b.x);
  const groups: { y: number; items: TextItem[] }[] = [];
  for (const it of sorted) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.y - it.y) <= tolerance) {
      g.items.push(it);
      g.y = g.items.reduce((s, x) => s + x.y, 0) / g.items.length;
    } else groups.push({ y: it.y, items: [it] });
  }
  return groups.map((g) => {
    const row = g.items.slice().sort((a, b) => a.x - b.x);
    const height = Math.max(...row.map((r) => r.height || 0), 0) || 10;
    const cells: Cell[] = [];
    for (const it of row) {
      const prev = cells[cells.length - 1];
      const gap = prev ? it.x - prev.x1 : Infinity;
      // Items closer than ~a character belong to the same cell; wider gaps are column breaks.
      const charW = it.str.length ? it.width / it.str.length || height * 0.5 : height * 0.5;
      if (prev && gap < Math.max(charW * 1.6, height * 0.45)) {
        const space = gap > charW * 0.25 && !/\s$/.test(prev.text) && !/^\s/.test(it.str) ? ' ' : '';
        prev.text += space + it.str;
        prev.x1 = Math.max(prev.x1, it.x + it.width);
      } else cells.push({ text: it.str, x0: it.x, x1: it.x + it.width });
    }
    for (const c of cells) c.text = c.text.replace(/\s+/g, ' ').trim();
    return { y: g.y, height, cells: cells.filter((c) => c.text), page };
  });
}

// ---------------------------------------------------------------- tokens

const SEP = '\t'; // cell boundary inside the flattened line

/** A date at the start: DD/MM, DD/MM/YY, DD/MM/YYYY, also with . or - (also 2024-03-05). */
const DATE_START = /^\s*(?:(\d{1,2})[/.\-](\d{1,2})(?:[/.\-](\d{4}|\d{2}))?|(\d{4})-(\d{2})-(\d{2}))(?![\d,]|\.\d)/;

/**
 * An amount has exactly two decimals; thousands are separated by a space,
 * a dot or a comma ("1 234,56", "1.234,56", "1,234.56"). A sign may lead or
 * trail ("-12,50", "12,50-", "+12,50"), a currency may follow, and CR/DB/D/C
 * markers are accepted.
 */
const AMOUNT =
  /(?<![\d.,/\-])(?:(?:€|EUR|\$|£)\s?)?([-+−–]\s?)?(\d{1,3}(?:[   .,'’]\d{3})+|\d+)[.,](\d{2})(?![\d])(\s?(?:€|EUR|eur|\$|£))?(\s?[-+−–](?![\d]))?(?:\s?(CR|DB|C|D|S|H)(?![A-Za-z]))?/g;

interface Amount {
  value: number; // absolute
  sign: -1 | 0 | 1;
  x0: number;
  x1: number;
  start: number;
  end: number;
}

interface FlatLine {
  text: string;
  /** x of each character of `text`, interpolated inside a cell. */
  xs: number[];
  /** Right edge of each character. */
  xe: number[];
}

function flatten(line: Line): FlatLine {
  let text = '';
  const xs: number[] = [];
  const xe: number[] = [];
  line.cells.forEach((c, i) => {
    if (i > 0) {
      text += SEP;
      xs.push(c.x0);
      xe.push(c.x0);
    }
    const w = (c.x1 - c.x0) / Math.max(1, c.text.length);
    for (let k = 0; k < c.text.length; k++) {
      xs.push(c.x0 + k * w);
      xe.push(c.x0 + (k + 1) * w);
    }
    text += c.text;
  });
  return { text, xs, xe };
}

function toNumber(intPart: string, dec: string): number {
  return Number(`${intPart.replace(/[   .,'’]/g, '')}.${dec}`);
}

function findAmounts(f: FlatLine, from: number): Amount[] {
  const out: Amount[] = [];
  AMOUNT.lastIndex = from;
  const text = f.text;
  for (const m of text.matchAll(AMOUNT)) {
    const start = m.index ?? 0;
    if (start < from) continue;
    const end = start + m[0].length;
    let sign: -1 | 0 | 1 = 0;
    const lead = m[1]?.trim();
    const trail = m[5]?.trim();
    const mark = m[6];
    if (lead === '-' || lead === '−' || lead === '–' || trail === '-' || trail === '−' || trail === '–' || mark === 'D' || mark === 'DB' || mark === 'S') sign = -1;
    else if (lead === '+' || trail === '+' || mark === 'C' || mark === 'CR' || mark === 'H') sign = 1;
    out.push({
      value: toNumber(m[2], m[3]),
      sign,
      // The number itself: a leading sign or currency may sit apart from it.
      x0: f.xs[start + Math.max(0, m[0].indexOf(m[2]))] ?? 0,
      x1: f.xe[end - 1] ?? f.xe[f.xe.length - 1],
      start,
      end,
    });
  }
  return out;
}

interface Dated {
  /** For numeric dates, d and m are the first and second numbers, in either order (see usOrder). */
  numeric?: boolean;
  date: { d: number; m: number; y: number | null };
  /** Index in the flat text where the label starts (after one or two dates). */
  labelFrom: number;
}

const validDay = (d: number, m: number) => d >= 1 && d <= 31 && m >= 1 && m <= 12;

/** Month names (fr, en, es, pt, it, de), by their first three letters, accents removed. */
const MONTHS: Record<string, number> = {
  jan: 1, ene: 1, gen: 1, janv: 1, feb: 2, fev: 2, mar: 3, mrz: 3, avr: 4, apr: 4, abr: 4, mai: 5, may: 5, mag: 5,
  jun: 6, giu: 6, jul: 7, lug: 7, aou: 8, aug: 8, ago: 8, sep: 9, set: 9, oct: 10, okt: 10, ott: 10, out: 10,
  nov: 11, dec: 12, dez: 12, dic: 12, mei: 5, mrt: 3,
};

function monthNumber(word: string): number | null {
  const w = word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (w.startsWith('jui')) return w[3] === 'l' ? 7 : 6; // juil / juin
  return MONTHS[w.slice(0, 3)] ?? null;
}

/** "8 janv. 2026", "08 March 2026", "Mar 8, 2026". */
const TEXT_DATE = /^\s*(?:(\d{1,2})(?:er)?\.?\s+([A-Za-zÀ-ÿ]{3,9})\.?(?:,?\s+(\d{4}|\d{2}))?|([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4}))(?![\d,]|\.\d)/;

function readTextDate(text: string): Dated | null {
  const m = TEXT_DATE.exec(text);
  if (!m) return null;
  const d = Number(m[1] ?? m[5]);
  const mo = monthNumber(m[2] ?? m[4]);
  if (!mo || !validDay(d, mo)) return null;
  const yr = m[3] ?? m[6];
  const y = yr ? (yr.length === 2 ? 2000 + Number(yr) : Number(yr)) : null;
  return { date: { d, m: mo, y }, labelFrom: m[0].length };
}

function readDate(text: string): Dated | null {
  const m = DATE_START.exec(text);
  if (!m) return readTextDate(text);
  let d: number, mo: number, y: number | null;
  if (m[4]) {
    y = Number(m[4]);
    mo = Number(m[5]);
    d = Number(m[6]);
  } else {
    d = Number(m[1]);
    mo = Number(m[2]);
    y = m[3] ? (m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])) : null;
  }
  // 03/13 is month/day (US): the order is settled once the whole statement is read.
  if (!(validDay(d, mo) || (!m[4] && validDay(mo, d)))) return null;
  let labelFrom = m[0].length;
  // Second date (value date): same shape, directly after the first.
  const second = DATE_START.exec(text.slice(labelFrom));
  if (second) {
    const sd = second[1] ? Number(second[1]) : Number(second[6]);
    const sm = second[2] ? Number(second[2]) : Number(second[5]);
    if (validDay(sd, sm) || validDay(sm, sd)) labelFrom += second[0].length;
  }
  return { numeric: true, date: { d, m: mo, y }, labelFrom };
}

// ---------------------------------------------------------------- filters

const BALANCE_LINE =
  /^(?:(?:ancien|nouveau|solde|total|report|sous[- ]total|nouvel|anc\.|nvx?)\b|saldovortrag|(?:balance|brought forward|carried forward|opening|closing|total|subtotal|saldo|totale|riporto|saldo anterior|übertrag|kontostand|summe|gesamt|saldo alt|saldo neu|transport|à reporter|a reportar|a riportare)\b)/i;

const FOOTER_LINE =
  /(?:\bpage\s*\d+|\bpage\s*:?\s*\d+\s*(?:\/|sur|of|de)\s*\d+|\biban\b|\bbic\b|\bswift\b|\bsiren\b|\bsiret\b|\brcs\b|\bcapital\b|www\.|https?:|\bregistered\b|\bagr[ée]ment\b|\bm[ée]diateur\b|\bsoci[ée]t[ée]\s+(?:anonyme|g[ée]n[ée]rale)\b|\bseite\s*\d+|\bp[áa]gina\s*\d+|\bpagina\s*\d+|\bsuite\s+(?:au|page)|\bà suivre\b|\bsuivre\b|\bcontinued\b|\bweiter\b)/i;

const HEADER_WORDS = {
  debit: /^(?:ch[èe]ques?(?:\s+et\s+d[ée]bits?)?|d[ée]bits?|debit|debet|debe|dare|af|uitgaven|d[ée]bit\s*\(?€|retraits?|sorties?|paid out|money out|withdrawals?|payments?|soll|belastung|lastschrift|cargos?|d[ée]bitos?|addebiti|uscite|saídas?|sa[ií]das?)\b/i,
  credit: /^(?:d[ée]p[ôo]ts?(?:\s+et\s+cr[ée]dits?)?|cr[ée]dits?|credit|haber|avere|bij|inkomsten|versements?|entr[ée]es?|paid in|money in|deposits?|receipts?|haben|gutschrift|abonos?|cr[ée]ditos?|accrediti|entrate|entradas?)\b/i,
  balance: /^(?:solde|balance|saldo|kontostand)\b/i,
};

const DATE_HEADER = /^(?:(?:post(?:ing)?|trans(?:action)?|value|booking|entry|posted)\s+)?date\b|^(?:fecha|datum|data|wertstellung|valuta|valuta\s+buchung|buchungstag|buchung|bokf[øo]ring|data\s+(?:valuta|operazione|contabile))\b/i;
const DESCRIPTION_HEADER = /^(?:omschrijving|mededeling|boeking|merchant|payee|particulars|narrative|description|libell[ée]|d[ée]tails?|concept|concepto|descri[çc][ãa]o|descrizione|buchungstext|verwendungszweck|op[ée]ration|transaction|nature)\b/i;
const AMOUNT_HEADER = /^[$€£]?\s*(?:montant|bedrag|amount|importe|importo|betrag|valor|monto|entrant|argent|money|\/?\s*sortant|in\s*\/\s*out|mouvement)\b/i;

interface Header {
  /** Columns that also hold text of the label (counterparty, payee). */
  extra: Cell[];
  debit?: Cell;
  credit?: Cell;
  balance?: Cell;
  date?: Cell;
  description?: Cell;
  /** Column(s) holding one signed amount (money in/out). */
  amount: Cell[];
  /** Every other header cell (category, fees, taxes...): amounts under them are ignored. */
  others: Cell[];
  /** Y of the header line: only lines below it are operations. */
  y: number;
}

const COUNTERPARTY_HEADER = /^(?:counterparty|benefici|b[ée]n[ée]ficiaire|tiers|empf[äa]nger|auftraggeber|destinatario)/i;

/** "Chèques et débits Dépôts et crédits ($)" is one cell when the columns are close: cut it in two. */
function splitMergedHeader(cells: Cell[]): Cell[] {
  const out: Cell[] = [];
  for (const c of cells) {
    const d = HEADER_WORDS.debit.exec(c.text) ? c.text.search(/\b(?:d[ée]p[ôo]ts?|cr[ée]dits?|deposits?|paid in|money in|haben|abonos?|accrediti)\b/i) : -1;
    if (d > 3) {
      const w = (c.x1 - c.x0) / c.text.length;
      out.push({ text: c.text.slice(0, d).trim(), x0: c.x0, x1: c.x0 + d * w }, { text: c.text.slice(d).trim(), x0: c.x0 + d * w, x1: c.x1 });
    } else out.push(c);
  }
  return out;
}

function readHeader(line: Line, all: Line[]): Header | 'other' | null {
  // A header line has no digit. Its cells may be spread over several lines
  // ("DATE" / "COMPTA", centred titles): read the block of header lines around it.
  // (a title such as "Jahreskontoauszug 2024" may sit on the same line as Debit and Credit)
  if (line.cells.some((c) => /\d/.test(c.text))) {
    const t = line.cells.map((c) => c.text);
    if (!(t.some((x) => HEADER_WORDS.debit.test(x)) && t.some((x) => HEADER_WORDS.credit.test(x)))) return null;
  }
  const gapMax = Math.max(line.height * 1.8, 14);
  const at = all.indexOf(line);
  const block = [line];
  const hasDigit = (o: Line) => o.cells.some((c) => /\d/.test(c.text));
  for (let i = at - 1; i >= 0 && !hasDigit(all[i]) && block[0].y - all[i].y >= -gapMax && Math.abs(all[i].y - block[0].y) <= gapMax; i--) block.unshift(all[i]);
  for (let i = at + 1; i < all.length && !hasDigit(all[i]) && Math.abs(block[block.length - 1].y - all[i].y) <= gapMax; i++) block.push(all[i]);
  const h: Header = { extra: [], amount: [], others: [], y: Math.min(...block.map((o) => o.y)) };
  for (const o of block) {
    for (const c of splitMergedHeader(o.cells)) {
      if (!/[A-Za-zÀ-ÿ]/.test(c.text)) continue; // titles in another script (Chinese, Thai...) repeat the Latin ones
      if (HEADER_WORDS.debit.test(c.text)) h.debit ??= c;
      else if (HEADER_WORDS.credit.test(c.text)) h.credit ??= c;
      else if (HEADER_WORDS.balance.test(c.text)) h.balance ??= c;
      else if (DATE_HEADER.test(c.text) && !h.date) h.date = c;
      else if (DESCRIPTION_HEADER.test(c.text) && !h.description) h.description = c;
      else if (COUNTERPARTY_HEADER.test(c.text)) h.extra.push(c);
      else if (AMOUNT_HEADER.test(c.text)) h.amount.push(c);
      else h.others.push(c);
    }
  }
  const split = !!(h.debit && h.credit);
  const signed = !!(h.date && (h.amount.length || h.balance) && !split);
  if (!split && !signed) {
    // A table with a date column but no usable amount columns (details, summaries): not operations.
    return h.date && (h.description || h.debit || h.credit || h.amount.length || h.balance) ? 'other' : null;
  }
  return h;
}

/** Credit card statements show charges as positive amounts: wording only they use. */
const CARD_STATEMENT = /minimum payment|payment due|paiement minimum|credit limit|limite de cr[ée]dit|zahlungsziel|pago m[ií]nimo|pagamento m[ií]nimo|pagamento minimo/i;

const CREDIT_WORDS =
  /\b(?:vir(?:ement)?\s+(?:re[cç]u|de|sepa\s+re[cç]u|instantan[ée]\s+re[cç]u)|re[cç]u|remise|d[ée]p[ôo]t|versement|salaire|paie|remboursement|cr[ée]dit|avoir|int[ée]r[êe]ts?\s+cr|deposit|salary|refund|transfer from|received|gehalt|gutschrift|eingang|ingreso|abono|n[óo]mina|accredito|stipendio|bonifico\s+a\s+vostro|rimborso|dep[óo]sito|sal[áa]rio|reembolso)\b/i;

// ---------------------------------------------------------------- main

interface RawOp {
  numeric: boolean;
  d: number;
  m: number;
  y: number | null;
  label: string;
  labelX0: number;
  amounts: Amount[];
  lineY: number;
  lineH: number;
  page: number;
  /** Header of the page this operation sits on. */
  header: Header | null;
  /** Shape of its table: operations from a different table are left out. */
  sig: string;
}

/** X ranges of the label columns: Description (and Counterparty), each up to the next header cell. */
function labelZones(h: Header | null | undefined): [number, number][] | null {
  if (!h || !h.description) return null;
  const all = [h.debit, h.credit, h.balance, ...h.amount, ...h.others, ...h.extra, h.description, h.date].filter((c): c is Cell => !!c);
  return [h.description, ...h.extra]
    .sort((a, b) => a.x0 - b.x0)
    .map((c) => {
      const next = all.filter((o) => o.x0 > c.x0 + 5).map((o) => o.x0);
      return [c.x0 - 6, (next.length ? Math.min(...next) : Infinity) - 3] as [number, number];
    });
}

/** Label text of a row: first non-amount cell of each label column, minus a date written at its start. */
function zoneText(line: Line, zones: [number, number][]): string {
  const parts: string[] = [];
  for (const zone of zones) {
    for (const c of line.cells) {
      if (c.x0 < zone[0] || c.x0 >= zone[1] || new RegExp(`^${AMOUNT.source}$`).test(c.text)) continue;
      const d = readDate(c.text);
      const text = d ? c.text.slice(d.labelFrom).trim() : c.text;
      if (!text) continue;
      parts.push(text);
      break; // further cells in the zone are other columns without a header (reference codes...)
    }
  }
  return parts.join(' ');
}

const clean = (s: string) =>
  s
    .replace(/\t/g, ' ')
    .replace(/[\d.,]+\s?EUR\s+1\s+EURO\s*=\s*[\d.,]+/gi, ' ') // card payment conversion note
    .replace(/\s+/g, ' ')
    .trim();

export function parseStatement(pages: TextItem[][], opts: ParseOptions = DEFAULT_OPTIONS): ParseResult {
  const raws: RawOp[] = [];
  let card = false;
  let skipped = 0;
  const yearVotes = new Map<number, number>();
  let lastHeader: Header | null = null;
  let open = true; // inside a table of operations
  let closedByOther = false;

  pages.forEach((items, pageIndex) => {
    const lines = buildLines(items, pageIndex, opts.yTolerance);
    let current: RawOp | null = null;
    let pageHeader: Header | null = null;
    open = !closedByOther;

    for (const line of lines) {
      const flat = flatten(line);
      if (!card && CARD_STATEMENT.test(flat.text)) card = true;
      const header = readHeader(line, lines);
      if (header === 'other') {
        open = false;
        closedByOther = true;
        pageHeader = null;
        lastHeader = null;
        current = null;
        continue;
      }
      if (header) {
        open = true;
        closedByOther = false;
        pageHeader = header;
        lastHeader = header;
        current = null;
        continue;
      }
      // Full dates anywhere in the page (statement period) tell the year.
      for (const m of flat.text.matchAll(/(?<!\d)(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})(?!\d)/g)) {
        if (validDay(Number(m[1]), Number(m[2])) || validDay(Number(m[2]), Number(m[1]))) yearVotes.set(Number(m[3]), (yearVotes.get(Number(m[3])) || 0) + 1);
      }

      // "TOTAL ..." with an amount ends the table (what follows is a summary).
      if (/^\s*(?:total|totale|sous[- ]total|subtotal|summe|gesamt)\b/i.test(flat.text) && findAmounts(flat, 0).length) {
        open = false;
        current = null;
        continue;
      }
      let dated = open ? readDate(flat.text) : null;
      const firstCell = line.cells[0];
      // With a known table header, an operation starts in the date column, below the header.
      const ref = pageHeader ?? lastHeader;
      if (dated && ref?.date && (Math.abs(firstCell.x0 - ref.date.x0) > 25 || (pageHeader && line.y > pageHeader.y))) dated = null;

      if (dated) {
        const rest = flat.text.slice(dated.labelFrom);
        const labelOnly = clean(rest.replace(AMOUNT, ' '));
        // "Total Nb000727 Kalken" is a merchant, "Total des opérations" is a sum.
        const merchantTotal = /^total(?:\s*$|\s+(?!(?:des|du|de|g[ée]n[ée]ral|mensuel|p[ée]riode|op[ée]rations|d[ée]bits?|cr[ée]dits?|mouvements?)\b)\S)/i.test(labelOnly);
        if (!merchantTotal && BALANCE_LINE.test(labelOnly)) {
          current = null;
          continue;
        }
        const amounts = findAmounts(flat, dated.labelFrom);
        const labelStartX = flat.xs[Math.min(dated.labelFrom + (rest.length - rest.trimStart().length), flat.xs.length - 1)] ?? firstCell.x0;
        // The label is everything that is not an amount, or the Description column when there is one.
        let label = rest;
        for (const a of amounts.slice().sort((p, q) => q.start - p.start)) {
          label = label.slice(0, a.start - dated.labelFrom) + SEP + label.slice(a.end - dated.labelFrom);
        }
        const zone = labelZones(ref);
        if (zone) {
          const inZone = zoneText(line, zone);
          // A row with no description (only a category): keep whatever text the row has.
          label = inZone || label;
        }
        current = {
          numeric: !!dated.numeric,
          d: dated.date.d,
          m: dated.date.m,
          y: dated.date.y,
          label: clean(label),
          labelX0: labelStartX,
          amounts,
          lineY: line.y,
          lineH: line.height,
          page: pageIndex,
          header: pageHeader ?? lastHeader,
          sig: signature(pageHeader ?? lastHeader),
        };
        raws.push(current);
        continue;
      }

      // Not a dated line: maybe the continuation of the operation above.
      if (!current) continue;
      const zone = labelZones(current.header);
      const text = clean(zone ? zoneText(line, zone) : flat.text);
      const gap = current.lineY - line.y;
      const leftOk = firstCell.x0 >= current.labelX0 - Math.max(6, current.lineH * 0.8);
      if (BALANCE_LINE.test(text) || FOOTER_LINE.test(text) || gap > Math.max(current.lineH * 2.6, 22) || !leftOk) {
        current = null;
        continue;
      }
      const amounts = findAmounts(flat, 0);
      if (current.amounts.length === 0 && amounts.length) {
        // The amount sits on the line below the date and label.
        current.amounts = amounts;
        let label = flat.text;
        for (const a of amounts.slice().sort((p, q) => q.start - p.start)) label = label.slice(0, a.start) + SEP + label.slice(a.end);
        current.label = clean(`${current.label} ${label}`);
      } else if (amounts.length === 0) {
        current.label = clean(`${current.label} ${text}`);
      } else {
        // An amount on a continuation line is a total or a subtotal, not a label.
        current = null;
        continue;
      }
      current.lineY = line.y;
      current.lineH = line.height;
    }
  });

  // Month/day (US) when a second number goes past 12 and the first never does.
  const us = raws.some((r) => r.numeric && r.m > 12) && !raws.some((r) => r.numeric && r.d > 12);
  if (us) for (const r of raws) if (r.numeric) [r.d, r.m] = [r.m, r.d];

  const kept = raws.filter((r) => {
    const ok = r.amounts.length > 0 && r.m >= 1 && r.m <= 12 && r.d <= 31;
    if (!ok) skipped++;
    return ok;
  });

  // Several table shapes: keep the main one (most rows), the others repeat or summarise it.
  const groups = new Map<string, number>();
  for (const r of kept) groups.set(r.sig, (groups.get(r.sig) || 0) + 1);
  const main = Array.from(groups.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
  const mainOps = groups.size > 1 ? kept.filter((r) => r.sig === main) : kept;
  const ignored = kept.length - mainOps.length;

  const { operations, method } = splitColumns(mainOps, card);
  return { operations: withYears(operations, yearVotes), method, skipped, ignored };
}

// ---------------------------------------------------------------- columns

interface Split {
  raw: RawOp;
  label: string;
  debit: number | null;
  credit: number | null;
}

function splitColumns(ops: RawOp[], card: boolean): { operations: Split[]; method: ColumnMethod } {
  // Balance column without a header: every operation line has an amount plus a running balance.
  const headered = ops.some((o) => o.header);
  let amountsOf = (o: RawOp) => o.amounts;
  if (!headered) {
    const withTwo = ops.filter((o) => o.amounts.length >= 2).length;
    if (ops.length > 0 && withTwo / ops.length >= 0.7) amountsOf = (o) => o.amounts.slice(0, -1);
  }

  const out: Split[] = [];
  let method: ColumnMethod = 'none';
  const note = (m: ColumnMethod) => {
    const order: ColumnMethod[] = ['none', 'keywords', 'position', 'sign', 'headers'];
    if (order.indexOf(m) > order.indexOf(method)) method = m;
  };

  // Right edges of unsigned amounts, to find two columns when there is no header.
  const edges = ops.flatMap((o) => amountsOf(o).filter((a) => a.sign === 0).map((a) => a.x1));
  const split = headered ? null : twoClusters(edges);

  const hasMinus = ops.some((o) => o.amounts.some((a) => a.sign < 0));

  for (const o of ops) {
    const list = amountsOf(o);
    if (list.length === 0) continue;
    let debit = 0;
    let credit = 0;
    let hasDebit = false;
    let hasCredit = false;
    const put = (side: 'd' | 'c', v: number) => {
      if (side === 'd') {
        debit += v;
        hasDebit = true;
      } else {
        credit += v;
        hasCredit = true;
      }
    };
    for (const a of list) {
      const h = o.header;
      const kind = h ? classify(h, (a.x0 + a.x1) / 2) : null;
      if (kind === 'x') continue; // balance, fees, taxes, category...
      if (kind === 'd' || kind === 'c') {
        put(kind, a.value);
        note('headers');
      } else if (kind === 'm') {
        // One signed column: "-12,50" is a debit, an unsigned amount is money coming in.
        // Bank account: "-" is money out. Credit card: a positive amount is a charge, "-" a payment or refund.
        const out = card ? a.sign >= 0 : a.sign < 0;
        const unsignedIn = card ? false : a.sign > 0 || hasMinus || CREDIT_WORDS.test(o.label);
        put(a.sign === 0 ? (unsignedIn ? 'c' : 'd') : out ? 'd' : 'c', a.value);
        note('headers');
      } else if (a.sign !== 0) {
        put(a.sign < 0 ? 'd' : 'c', a.value);
        note('sign');
      } else if (split) {
        put(a.x1 < split ? 'd' : 'c', a.value);
        note('position');
      } else {
        put(CREDIT_WORDS.test(o.label) ? 'c' : 'd', a.value);
        note('keywords');
      }
    }
    if (hasDebit || hasCredit) {
      out.push({ raw: o, label: o.label, debit: hasDebit ? round(debit) : null, credit: hasCredit ? round(credit) : null });
    }
  }
  return { operations: out, method };
}

const center = (c: Cell) => (c.x0 + c.x1) / 2;

/** Rounded positions of the date, description and amount columns. */
function signature(h: Header | null): string {
  if (!h) return 'none';
  const amount = h.amount[0] ?? h.debit;
  const r = (n?: number) => (n == null ? '-' : Math.round(n / 25));
  return `${r(h.date?.x0)}|${r(h.description?.x0)}|${r(amount && center(amount))}`;
}

/** Which column an amount falls in: debit, credit, one signed amount (m), or something to ignore (x). */
function classify(h: Header, x: number): 'd' | 'c' | 'm' | 'x' {
  type Col = { kind: 'd' | 'c' | 'm' | 'x'; cell: Cell; named: boolean };
  const cols: Col[] = [];
  const add = (kind: Col['kind'], cell: Cell | undefined, named: boolean) => cell && cols.push({ kind, cell, named });
  add('d', h.debit, true);
  add('c', h.credit, true);
  add('x', h.balance, true);
  for (const c of h.amount) add('m', c, true);
  for (const c of h.others) add('x', c, false);
  add('x', h.description, false);
  add('x', h.date, false);
  // An amount that sits under a debit/credit/amount/balance title belongs to it,
  // whatever else (a watermark, another title) is near.
  const under = cols.filter((c) => c.named && x >= c.cell.x0 - 4 && x <= c.cell.x1 + 4);
  if (!under.length) {
    // An amount written inside the label ("... 6,99 EUR") is not a movement:
    // it sits left of every amount column.
    const named = cols.filter((c) => c.named).map((c) => c.cell.x0);
    if (named.length && x < Math.min(...named) - 4) return 'x';
  }
  const pool = under.length ? under : cols;
  let best = pool[0];
  for (const c of pool) if (Math.abs(center(c.cell) - x) < Math.abs(center(best.cell) - x)) best = c;
  return best.kind;
}

const round = (n: number) => Math.round(n * 100) / 100;

/** Splits right edges into two groups if there is a clear gap; returns the boundary. */
function twoClusters(xs: number[]): number | null {
  if (xs.length < 4) return null;
  const s = xs.slice().sort((a, b) => a - b);
  let best = -1;
  let at = 0;
  for (let i = 1; i < s.length; i++) {
    const g = s[i] - s[i - 1];
    if (g > best) {
      best = g;
      at = i;
    }
  }
  const span = s[s.length - 1] - s[0];
  // The gap must be wide and both sides must be populated.
  if (span < 40 || best < span * 0.4 || at < 2 || s.length - at < 2) return null;
  return (s[at] + s[at - 1]) / 2;
}

// ---------------------------------------------------------------- dates

const pad = (n: number) => String(n).padStart(2, '0');

function withYears(ops: Split[], votes: Map<number, number>): Operation[] {
  const years = Array.from(votes.entries()).sort((a, b) => b[1] - a[1]);
  const modal = years[0]?.[0] ?? null;
  const [first, second] = years.length >= 2 ? [Math.min(years[0][0], years[1][0]), Math.max(years[0][0], years[1][0])] : [modal, modal];

  // A statement over New Year: the month drops (12 -> 01) once, dates have no year.
  const wrapAt = ops.findIndex((o, i) => i > 0 && ops[i - 1].raw.m - o.raw.m >= 6 && o.raw.y == null);
  const crosses = wrapAt > 0 && first != null && second === first + 1;

  return ops.map((o, i) => {
    let y = o.raw.y;
    if (y == null && modal != null) y = crosses ? (i < wrapAt ? first : second) : modal;
    const date = y != null ? `${pad(o.raw.d)}/${pad(o.raw.m)}/${y}` : `${pad(o.raw.d)}/${pad(o.raw.m)}`;
    return { date, label: o.label, debit: o.debit, credit: o.credit };
  });
}
