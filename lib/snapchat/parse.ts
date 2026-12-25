/**
 * Snapchat chats, from "My Data" with the JSON files option:
 *
 *   json/chat_history.json  { "<friend's username or group UUID>": [{ From, "Media Type",
 *                           Created: "2026-10-21 19:20:11 UTC", Content, "Conversation Title",
 *                           IsSender, "Created(microseconds)", IsSaved, "Media IDs" }] }
 *   json/friends.json       { Friends: [{ Username, "Display Name" }], … }
 *   chat_media/             2026-10-21_<media id>.jpg, when "chat media" was ticked
 *
 * Only what was saved in the chat is in the export: Snapchat deletes the rest.
 * "Created(microseconds)" holds milliseconds in current exports. The sender flag
 * is IsSender or isSender depending on the export. snap_history.json has the same
 * shape but lists snaps without their content: it is not read.
 */
import type { ChatMessage, ParsedChat } from '../whatsapp/parse';

export interface SnapThread {
  id: string;
  title: string;
  count: number;
  last: number;
  raw: any[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const baseName = (p: string) => p.split('/').pop() || p;

const parseJson = (text: string): any => {
  try {
    return JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch {
    return null;
  }
};

const isRecord = (m: any) => m && typeof m === 'object' && typeof m.From === 'string' && typeof m['Media Type'] === 'string' && typeof m.Created === 'string';

/** The content of chat_history.json, or null when the file is something else. An export with no saved chat gives {}. */
export function readSnapChats(path: string, text: string): Record<string, any[]> | null {
  if (/snap_history/i.test(baseName(path))) return null;
  const data = parseJson(text);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  const lists = Object.values(data);
  if (lists.length === 0) return /^chat_history\.json$/i.test(baseName(path)) ? {} : null;
  if (!lists.every(Array.isArray) || !(lists as any[][]).some((l) => l.some(isRecord))) return null;
  return Object.fromEntries(Object.entries(data as Record<string, any[]>).map(([k, l]) => [k, l.filter(isRecord)]));
}

/** Username -> display name, from friends.json (current, deleted, blocked friends...). */
export function readSnapNames(text: string): Map<string, string> {
  const names = new Map<string, string>();
  const data = parseJson(text);
  if (!data || typeof data !== 'object') return names;
  for (const list of Object.values(data)) {
    if (!Array.isArray(list)) continue;
    for (const f of list as any[]) {
      const user = f?.Username;
      const name = f?.['Display Name'];
      if (typeof user === 'string' && typeof name === 'string' && name.trim() && !names.has(user)) names.set(user, name.trim());
    }
  }
  return names;
}

function timeOf(m: any): number {
  const c = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d):(\d\d)/.exec(m.Created);
  return c ? Date.UTC(+c[1], +c[2] - 1, +c[3], +c[4], +c[5], +c[6]) : 0;
}

/** Finer than `Created`, only used to order messages of the same second. */
function orderOf(m: any): number {
  const n = Number(m['Created(microseconds)']);
  return n > 0 ? (n > 1e14 ? n / 1000 : n) : timeOf(m);
}

export function snapThreads(chats: Record<string, any[]>, names: Map<string, string>): SnapThread[] {
  return Object.entries(chats)
    .map(([id, raw]) => {
      const group = raw.map((m) => m['Conversation Title']).filter((t) => typeof t === 'string' && t.trim()).pop();
      const people = Array.from(new Set(raw.map((m) => m.From as string)));
      return {
        id,
        title: group || names.get(id) || (UUID.test(id) ? people.map((p) => names.get(p) || p).join(', ') : id),
        count: raw.length,
        last: raw.reduce((max, m) => Math.max(max, timeOf(m)), 0),
        raw,
      };
    })
    .filter((t) => t.count > 0)
    .sort((a, b) => b.last - a.last);
}

export const mediaIds = (m: any): string[] =>
  String(m['Media IDs'] || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

/** "chat_media/2026-10-21_b~Ei0S.jpg" -> "b~Ei0S": the id the message refers to. */
export function idOfMediaFile(path: string): string | null {
  const m = /^\d{4}-\d\d-\d\d_(.+)$/.exec(baseName(path));
  return m ? m[1].replace(/\.[A-Za-z0-9]{1,8}$/, '') : null;
}

/** `fileOf`: the file name of a media id, when the export has it. */
export function snapToChat(t: SnapThread, names: Map<string, string>, fileOf: (id: string) => string | undefined): ParsedChat & { me: string | null } {
  // Friends rename themselves and may share a name: the username, which is unique, stays visible.
  const nameOf = (user: string) => (names.has(user) && names.get(user) !== user ? `${names.get(user)} (${user})` : user);
  const messages: ChatMessage[] = [];
  let me: string | null = null;
  for (const m of [...t.raw].sort((a, b) => orderOf(a) - orderOf(b))) {
    const ms = timeOf(m);
    if (!ms) continue;
    // Real instants, shown at the wall-clock time of this device (the convention the PDF uses).
    const time = ms - new Date(ms).getTimezoneOffset() * 60_000;
    const author = nameOf(m.From);
    if (m.IsSender === true || m.isSender === true) me = author;
    const type = m['Media Type'].toUpperCase();
    const text = typeof m.Content === 'string' ? m.Content : '';
    const ids = mediaIds(m);
    if (/ERASED/.test(type)) {
      messages.push({ time, author, text: '', deleted: true });
      continue;
    }
    if (text.trim()) messages.push({ time, author, text });
    for (const id of ids) {
      const file = fileOf(id);
      messages.push(file ? { time, author, text: '', attachment: file } : { time, author, text: '', mediaOmitted: true });
    }
    if (text.trim() || ids.length) continue;
    // Never drop an entry silently: calls, screenshots taken and other events keep Snapchat's own label.
    if (/^(MEDIA|IMAGE|VIDEO|NOTE|STICKER)$/.test(type)) messages.push({ time, author, text: '', mediaOmitted: true });
    else messages.push({ time, author, text: `[${m['Media Type']}]` });
  }
  const authors = Array.from(new Set(messages.map((m) => m.author!)));
  return { messages, authors, format: 'snapchat', dateOrder: 'DMY', hasSeconds: true, hour12: false, me };
}
