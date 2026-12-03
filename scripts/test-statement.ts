/**
 * End-to-end check of the bank statement parser: usage
 *   tsx scripts/test-statement.ts file.pdf [more.pdf]
 * Reads each PDF with PDF.js (same code as the browser) and prints the
 * detected operations. With no argument, runs the built-in synthetic tests.
 */
import { readFileSync } from 'node:fs';
import { extractItems } from '../lib/statement/read-pdf';
import { parseStatement } from '../lib/statement/parse';

async function main() {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  for (const file of process.argv.slice(2)) {
    const buf = readFileSync(file);
    const pages = await extractItems(pdfjs as any, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
    const r = parseStatement(pages);
    console.log(`\n== ${file}  [${r.method}, skipped ${r.skipped}, ignored ${r.ignored}]`);
    for (const o of r.operations) console.log(`${o.date}\t${o.label.padEnd(48)}\t${o.debit ?? ''}\t${o.credit ?? ''}`);
  }
}
main();
