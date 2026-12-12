'use client';
/**
 * Runs the slow jobs in a dedicated Web Worker, or on the page when a worker
 * cannot be started (old browser, blocked script) or lacks what a job needs.
 * After one failure the worker is not tried again for this visit.
 */
import type { FromWorker, JobKind, Jobs, ToWorker } from './protocol';

type Progress = (done: number, total: number) => void;
type Pending = { resolve: (v: any) => void; reject: (e: unknown) => void; onProgress?: Progress; local: () => Promise<unknown> };

/** The worker stopped before answering; a transferred zip was lost with it. */
export class WorkerLost extends Error {}

let worker: Promise<Worker | null> | null = null;
const pending = new Map<number, Pending>();
let seq = 0;

function broken(w: Worker | null) {
  w?.terminate();
  worker = Promise.resolve(null);
  for (const [id, p] of pending) {
    pending.delete(id);
    p.reject(new WorkerLost('worker stopped'));
  }
}

function start(): Promise<Worker | null> {
  if (worker) return worker;
  worker = new Promise((resolve) => {
    let w: Worker;
    try {
      if (typeof Worker === 'undefined') return resolve(null);
      w = new Worker(new URL('./heavy.worker.ts', import.meta.url));
    } catch {
      return resolve(null);
    }
    let ready = false;
    w.onmessage = (e: MessageEvent<FromWorker>) => {
      const msg = e.data;
      if ('ready' in msg) {
        ready = true;
        return resolve(w);
      }
      const p = pending.get(msg.id);
      if (!p) return;
      if ('progress' in msg) return p.onProgress?.(...msg.progress);
      pending.delete(msg.id);
      if ('result' in msg) p.resolve(msg.result);
      else if ('unsupported' in msg) p.local().then(p.resolve, p.reject);
      else p.reject(Object.assign(new Error(msg.error), { bytes: msg.bytes }));
    };
    w.onerror = (e) => {
      e.preventDefault();
      if (!ready) resolve(null);
      broken(w);
    };
  });
  return worker;
}

const local: { [K in JobKind]: (input: Jobs[K]['in'], onProgress?: Progress) => Promise<Jobs[K]['out']> } = {
  unzip: async ({ bytes, names }) => ({ entries: (await import('./unzip')).unzipNames(bytes, names), bytes }),
  images: async (jobs, onProgress) => (await import('./image')).resizeImages(jobs, onProgress),
  chatPdf: async (job) => (await import('./pdf')).buildChatPdf(job, ''),
  shotsPdf: async (job) => (await import('./pdf')).buildShotsPdf(job, ''),
};

/**
 * Runs a job off the page when possible. `transfer`: buffers moved to the
 * worker rather than copied (they cannot be used on the page until the
 * worker gives them back).
 */
export async function runJob<K extends JobKind>(kind: K, input: Jobs[K]['in'], opts: { onProgress?: Progress; transfer?: Transferable[] } = {}): Promise<Jobs[K]['out']> {
  const runLocal = () => local[kind](input, opts.onProgress);
  const w = await start();
  if (!w) return runLocal();
  const id = ++seq;
  try {
    return await new Promise<Jobs[K]['out']>((resolve, reject) => {
      pending.set(id, { resolve, reject, onProgress: opts.onProgress, local: runLocal });
      w.postMessage({ id, kind, payload: input } satisfies ToWorker, opts.transfer ?? []);
    });
  } catch (err) {
    // Nothing was moved to the worker: the page can still do the job (a worker
    // may lack something the page has).
    if (!opts.transfer?.length) return runLocal();
    throw err;
  }
}
