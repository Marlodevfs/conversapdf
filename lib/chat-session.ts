'use client';

/**
 * Keeps the conversation the visitor already loaded, so moving from the free
 * analyzer to the PDF (or reloading, or coming back from a payment page) never
 * asks for the file again.
 *
 * Stays on the device: IndexedDB in this browser, nothing is sent anywhere.
 * Scoped to the browser tab: the record is only read back when its token
 * matches the one in this tab's sessionStorage, so another tab never picks it
 * up. It expires after two hours (wiped on the next visit past that), and
 * "start again" clears it.
 */
import type { LoadedChat } from '@/lib/whatsapp/load';

const DB = 'cpdf';
const STORE = 'session';
const KEY = 'chat';
const TOKEN = 'cpdf-chat-token';
const TTL_MS = 2 * 60 * 60 * 1000;
/** Past this, copying the media would cost too much memory (phones): keep it in this page only. */
const MAX_BYTES = 300 * 1024 * 1024;

interface Stored {
  token: string;
  savedAt: number;
  chat: LoadedChat;
}

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('no indexedDB'));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

function tabToken(create: boolean): string | null {
  try {
    let t = sessionStorage.getItem(TOKEN);
    if (!t && create) {
      t = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
      sessionStorage.setItem(TOKEN, t);
    }
    return t;
  } catch {
    return null;
  }
}

export async function saveChat(chat: LoadedChat): Promise<void> {
  try {
    const size = Object.values(chat.media).reduce((s, b) => s + b.byteLength, 0);
    if (size > MAX_BYTES) return clearChat();
    const token = tabToken(true);
    if (!token) return;
    const value: Stored = { token, savedAt: Date.now(), chat };
    await run('readwrite', (s) => s.put(value, KEY));
  } catch {
    // Private mode, quota, no IndexedDB: the chat simply stays in this page only.
  }
}

/** The chat this tab loaded earlier, or null. A copy past its time is wiped. */
export async function loadChat(): Promise<LoadedChat | null> {
  try {
    const stored = (await run<Stored | undefined>('readonly', (s) => s.get(KEY))) ?? null;
    if (!stored) return null;
    const token = tabToken(false);
    if (!token || stored.token !== token || Date.now() - stored.savedAt > TTL_MS || !stored.chat?.messages?.length) {
      // Another tab's live copy is left alone; an expired one goes.
      if (Date.now() - stored.savedAt > TTL_MS) await clearChat();
      return null;
    }
    return stored.chat;
  } catch {
    return null;
  }
}

export async function clearChat(): Promise<void> {
  // Synchronous first: even if the page unloads before the delete commits, the record no longer matches this tab.
  try {
    sessionStorage.removeItem(TOKEN);
  } catch {}
  try {
    await run('readwrite', (s) => s.delete(KEY));
  } catch {}
}
