/**
 * Reads the text items (with X/Y) of every page of a PDF, with PDF.js.
 * Runs in the browser; the file is never sent anywhere. The worker is bundled
 * with the site (no CDN).
 */
import type { TextItem } from './parse';

export type ReadError = 'password' | 'unreadable' | 'no-text';

export class StatementReadError extends Error {
  constructor(public code: ReadError) {
    super(code);
  }
}

interface PdfJs {
  getDocument(src: { data: Uint8Array }): { promise: Promise<any>; destroy?: () => Promise<void> };
}

/** Engine-agnostic part, also used by the Node test. */
export async function extractItems(pdfjs: PdfJs, data: ArrayBuffer, onPage?: (done: number, total: number) => void): Promise<TextItem[][]> {
  let doc: any;
  const task = pdfjs.getDocument({ data: new Uint8Array(data.slice(0)) });
  try {
    doc = await task.promise;
  } catch (e: any) {
    throw new StatementReadError(e?.name === 'PasswordException' ? 'password' : 'unreadable');
  }
  const pages: TextItem[][] = [];
  let count = 0;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const content = await page.getTextContent();
    const items: TextItem[] = [];
    for (const it of content.items as any[]) {
      if (typeof it.str !== 'string' || !it.transform) continue;
      items.push({ str: it.str, x: it.transform[4], y: it.transform[5], width: it.width || 0, height: it.height || Math.abs(it.transform[3]) || 10 });
    }
    count += items.filter((i) => i.str.trim()).length;
    pages.push(items);
    page.cleanup();
    onPage?.(n, doc.numPages);
  }
  await (doc.destroy?.() ?? task.destroy?.());
  if (count === 0) throw new StatementReadError('no-text');
  return pages;
}

export async function readPdf(data: ArrayBuffer, onPage?: (done: number, total: number) => void): Promise<TextItem[][]> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
  return extractItems(pdfjs as unknown as PdfJs, data, onPage);
}
