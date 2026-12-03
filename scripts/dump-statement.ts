/**
 * Debug helper: prints the lines and cells (with X ranges) PDF.js sees on a page.
 *   tsx scripts/dump-statement.ts file.pdf [page] [maxLines]
 */
import { readFileSync } from 'node:fs';
import { extractItems } from '../lib/statement/read-pdf';
import { buildLines } from '../lib/statement/parse';

(async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const b = readFileSync(process.argv[2]);
  const pages = await extractItems(pdfjs as any, b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  const n = Number(process.argv[3] || 1);
  const max = Number(process.argv[4] || 40);
  console.log(`page ${n}/${pages.length}`);
  for (const l of buildLines(pages[n - 1], n - 1, 3).slice(0, max)) {
    console.log(`${Math.round(l.y)}\t${l.cells.map((c) => `[${Math.round(c.x0)}-${Math.round(c.x1)}]${c.text}`).join(' | ')}`.slice(0, 220));
  }
})();
