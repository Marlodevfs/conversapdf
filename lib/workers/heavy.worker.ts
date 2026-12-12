/// <reference lib="webworker" />
/**
 * Dedicated worker for the slow work: inflating the zip, redrawing pictures
 * and laying out the PDF, so the page stays responsive. Everything stays in
 * the browser: the worker only talks to the page that started it.
 */
import type { FromWorker, ToWorker } from './protocol';

const scope = self as unknown as DedicatedWorkerGlobalScope;
const post = (msg: FromWorker, transfer: Transferable[] = []) => scope.postMessage(msg, transfer);

scope.onmessage = async (e: MessageEvent<ToWorker>) => {
  const { id, kind, payload } = e.data;
  try {
    switch (kind) {
      case 'unzip': {
        const { bytes, names } = payload as { bytes: Uint8Array; names: string[] };
        try {
          const { unzipNames } = await import('./unzip');
          const entries = unzipNames(bytes, names);
          // The zip goes back too: the page still needs it (fingerprint, second pass).
          const transfer = new Set<ArrayBuffer>([bytes.buffer as ArrayBuffer]);
          for (const b of Object.values(entries)) transfer.add(b.buffer as ArrayBuffer);
          post({ id, result: { entries, bytes } }, [...transfer]);
        } catch (err) {
          post({ id, error: String(err), bytes }, [bytes.buffer as ArrayBuffer]);
        }
        return;
      }
      case 'images': {
        const { canDrawImages, resizeImages } = await import('./image');
        if (!canDrawImages()) return post({ id, unsupported: true });
        const result = await resizeImages(payload as any, (d, t) => post({ id, progress: [d, t] }));
        return post({ id, result });
      }
      case 'chatPdf': {
        const { buildChatPdf } = await import('./pdf');
        return post({ id, result: await buildChatPdf(payload as any, scope.location.origin) });
      }
      case 'shotsPdf': {
        const { buildShotsPdf } = await import('./pdf');
        return post({ id, result: await buildShotsPdf(payload as any, scope.location.origin) });
      }
    }
  } catch (err) {
    post({ id, error: String(err) });
  }
};

post({ ready: true });
