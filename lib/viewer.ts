import type { ChatMessage } from './whatsapp/parse';

/** Lower case, without accents: "resume" finds "Résumé". */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Positions of the messages whose text or file name holds the query. */
export function searchMessages(messages: ChatMessage[], query: string): number[] {
  const q = fold(query.trim());
  if (!q) return [];
  const hits: number[] = [];
  messages.forEach((m, i) => {
    if (fold(m.text).includes(q) || (m.attachment && fold(m.attachment).includes(q))) hits.push(i);
  });
  return hits;
}

/** The first message on that day (YYYY-MM-DD) or after it; the last one when the chat ends before. */
export function indexOfDay(messages: ChatMessage[], day: string): number {
  const t = Date.parse(`${day}T00:00:00Z`);
  if (Number.isNaN(t)) return 0;
  const i = messages.findIndex((m) => m.time >= t);
  return i < 0 ? messages.length - 1 : i;
}

const MIME: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', heic: 'image/heic',
  opus: 'audio/ogg', ogg: 'audio/ogg', m4a: 'audio/mp4', mp3: 'audio/mpeg', aac: 'audio/aac', wav: 'audio/wav',
  mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', '3gp': 'video/3gpp',
};

/** What the browser can show in place; null for documents, contacts and unknown files. */
export function mediaType(name: string): { kind: 'image' | 'audio' | 'video'; mime: string } | null {
  const mime = MIME[/\.([a-z0-9]+)$/i.exec(name)?.[1].toLowerCase() ?? ''];
  return mime ? { kind: mime.split('/')[0] as 'image' | 'audio' | 'video', mime } : null;
}
