'use client';

/**
 * Keeps what the visitor loaded (a parsed chat, or screenshot files) while
 * they pay. The Polar checkout is an overlay, so the page normally stays; but
 * some payments (3-D Secure on a phone, a bank app) send the whole tab to the
 * success URL, which reloads the page and loses everything held in memory.
 *
 * Stored in IndexedDB on this device only, never sent anywhere, and removed as
 * soon as the checkout ends, when it is restored, or at the next visit once it
 * is older than MAX_AGE.
 */
import type { LoadedChat } from '@/lib/whatsapp/load';

const DB = 'cpdf';
const STORE = 'pending';
const KEY = 'last';
const MAX_AGE = 60 * 60 * 1000;
/** Past this, writing would delay the checkout (and phones may refuse the space): skip it. */
export const MAX_PENDING_BYTES = 300 * 1024 * 1024;

export type PendingChat = { kind: 'chat'; chat: LoadedChat; me: string; from: string; to: string; hidePhones?: boolean };
export type PendingShots = { kind: 'shots'; files: File[]; title: string };
export type Pending = PendingChat | PendingShots;

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('no indexedDB'));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  const db = await open();
  try {
    return await new Promise<T | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req ? req.result : undefined);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export function pendingSize(p: Pending): number {
  if (p.kind === 'shots') return p.files.reduce((n, f) => n + f.size, 0);
  return Object.values(p.chat.media).reduce((n, b) => n + b.byteLength, 0) + p.chat.sourceSize;
}

/** Never throws: a failure only means there is nothing to restore after a reload. */
export async function savePending(p: Pending): Promise<void> {
  if (pendingSize(p) > MAX_PENDING_BYTES) return;
  await run('readwrite', (s) => s.put({ savedAt: Date.now(), value: p }, KEY)).catch(() => {});
}

export async function loadPending(): Promise<Pending | null> {
  const row = (await run<{ savedAt: number; value: Pending }>('readonly', (s) => s.get(KEY)).catch(() => undefined)) ?? null;
  if (!row) return null;
  if (Date.now() - row.savedAt > MAX_AGE) {
    await clearPending();
    return null;
  }
  return row.value;
}

export async function clearPending(): Promise<void> {
  await run('readwrite', (s) => s.delete(KEY)).catch(() => {});
}
