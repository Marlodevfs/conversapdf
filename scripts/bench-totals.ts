/**
 * Checks the parser against the totals printed in each statement ("Total ..." line
 * with the debit total then the credit total, as in the Algoan fake statements).
 *   tsx scripts/bench-totals.ts <dir with PDFs>
 * Prints one line per failing PDF and a summary.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { extractItems } from '../lib/statement/read-pdf';
import { buildLines, parseStatement } from '../lib/statement/parse';

const AMOUNT = /-?\d{1,3}(?:[ .,'  ]\d{3})*[.,]\d{2}|-?\d+[.,]\d{2}/g;
const num = (s: string) => {
  const t = s.replace(/[ '  ]/g, '');
  const d = Math.max(t.lastIndexOf(','), t.lastIndexOf('.'));
  return Math.abs(Number(t.slice(0, d).replace(/[.,]/g, '') + '.' + t.slice(d + 1)));
};

(async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const dir = process.argv[2];
  let ok = 0;
  let bad = 0;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.pdf')).sort()) {
    const b = readFileSync(join(dir, f));
    let pages;
    try {
      pages = await extractItems(pdfjs as any, b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
    } catch (e: any) {
      console.log(`${f}: unreadable (${e.code})`);
      bad++;
      continue;
    }
    let want: [number, number] | null = null;
    pages.forEach((p, i) => {
      for (const l of buildLines(p, i, 3)) {
        const text = l.cells.map((c) => c.text).join('\t');
        if (!want && /^\s*(?:total|totaal|totale|summe|gesamt)/i.test(text)) {
          const a = text.match(AMOUNT);
          if (a && a.length >= 2) want = [num(a[a.length - 2]), num(a[a.length - 1])];
        }
      }
    });
    const r = parseStatement(pages);
    const d = r.operations.reduce((s, o) => s + (o.debit ?? 0), 0);
    const c = r.operations.reduce((s, o) => s + (o.credit ?? 0), 0);
    if (!want) {
      console.log(`${f}: no totals line (parsed ${r.operations.length} ops, debit ${d.toFixed(2)}, credit ${c.toFixed(2)})`);
      continue;
    }
    const w = want as [number, number];
    if (Math.abs(d - w[0]) < 0.011 && Math.abs(c - w[1]) < 0.011) ok++;
    else {
      bad++;
      console.log(`${f}: ${r.operations.length} ops, debit ${d.toFixed(2)} vs ${w[0].toFixed(2)}, credit ${c.toFixed(2)} vs ${w[1].toFixed(2)} [${r.method}]`);
    }
  }
  console.log(`\n${ok} ok, ${bad} failing`);
})();
