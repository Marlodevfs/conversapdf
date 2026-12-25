/**
 * Parser for WhatsApp "Export chat" text files.
 *
 * Handles both export families and the regional variants we have seen:
 *   iOS:     [15/03/2024, 14:05:23] Ana: Hola
 *            [3/15/24, 2:05:23 PM] Ana: Hi
 *            [15.03.24, 14:05:23] Ana: Hallo
 *   Android: 15/03/2024, 14:05 - Ana: Hola
 *            3/15/24, 2:05 PM - Ana: Hi
 *            15/03/24 14:05 – Ana: Ciao
 *
 * Day/month order is not stored in the file, so it is inferred from all the dates
 * in the chat (a value above 12 settles it); the 12-hour clock is detected from
 * the AM/PM marker (also "a. m." / "p. m." as written by Spanish phones).
 *
 * Timestamps are kept as wall-clock time: they are built with Date.UTC and must be
 * formatted with timeZone "UTC", so the PDF shows exactly what the phone showed.
 */

export type DateOrder = 'DMY' | 'MDY' | 'YMD';

export interface ChatMessage {
  /** Wall-clock time encoded as a UTC timestamp (format with timeZone: 'UTC'). */
  time: number;
  /** Sender name, or null for system messages (encryption notice, "X added Y"...). */
  author: string | null;
  text: string;
  /** File name of an attached media, when the export references one. */
  attachment?: string;
  /** True when the export only says the media was left out ("<Media omitted>"). */
  mediaOmitted?: boolean;
  /** "This message was deleted" and its translations. */
  deleted?: boolean;
}

export interface ParsedChat {
  messages: ChatMessage[];
  authors: string[];
  format: 'ios' | 'android' | 'meta' | 'line' | 'kakao' | 'snapchat';
  dateOrder: DateOrder;
  /**
   * True when nothing in the file settles day/month order (every day is <= 12) and the
   * order was guessed: the visitor is asked to check the dates and can swap them.
   */
  dateOrderGuessed?: boolean;
  hasSeconds: boolean;
  hour12: boolean;
}

export class ChatParseError extends Error {
  constructor(public code: 'empty' | 'not-whatsapp') {
    super(code);
  }
}

const DATE = String.raw`(\d{1,4})[./-](\d{1,2})[./-](\d{1,4})`;
const TIME = String.raw`(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?(?:\s?([AaPp])\.?\s?[Mm]\.?)?`;
const IOS_HEADER = new RegExp(String.raw`^\[${DATE},?\s+${TIME}\]\s(.*)$`);
const ANDROID_HEADER = new RegExp(String.raw`^${DATE},?\s+${TIME}\s[-–]\s(.*)$`);

/** Invisible direction marks WhatsApp sprinkles in exports. */
const INVISIBLE = /[‎‏‪-‮⁦-⁩﻿]/g;

/** iOS: "<attached: 00000012-PHOTO-2024-03-15-14-05-23.jpg>" in any language. */
const IOS_ATTACHMENT = /^<[^<>:]{1,40}:\s*([^<>]+?\.[A-Za-z0-9]{2,5})>$/;
/** Android: "IMG-20240315-WA0001.jpg (file attached)" in any language. */
const ANDROID_ATTACHMENT = /^(\S+\.[A-Za-z0-9]{2,5})\s+\([^()]{3,40}\)$/;

const OMITTED_WORDS =
  /omitted|omitid[oa]s?|ocult[oa]|ocultad[oa]|omess[oi]|omis(es)?|weggelassen|ausgelassen|ausgeschlossen|exclu[ií]d[oa]s?|non incluso|non inclus|استبعاد|tidak disertakan|dahil edilmedi|省略|已省略|생략|제외|ไม่รวม|ละเว้น/i;
const DELETED_WORDS =
  /^(this message was deleted|you deleted this message|se eliminó este mensaje|eliminaste este mensaje|esta mensagem foi apagada|você apagou esta mensagem|questo messaggio è stato eliminato|hai eliminato questo messaggio|ce message a été supprimé|vous avez supprimé ce message|diese nachricht wurde gelöscht|du hast diese nachricht gelöscht|تم حذف هذه الرسالة|لقد حذفت هذه الرسالة|pesan ini dihapus|anda menghapus pesan ini|bu mesaj silindi|bu mesajı sildiniz|このメッセージは削除されました|このメッセージを削除しました|此訊息已刪除|你已刪除此訊息|您已刪除此訊息|삭제된 메시지입니다|이 메시지를 삭제했습니다|ข้อความนี้ถูกลบ|คุณลบข้อความนี้)\.?$/i;

const ENCRYPTION_NOTICE =
  /^(messages and calls are end-to-end encrypted|los mensajes y las llamadas están cifrados|as mensagens e as chamadas são protegidas|i messaggi e le chiamate sono crittografati|les messages et les appels sont chiffrés|nachrichten und anrufe sind ende-zu-ende-verschlüsselt|الرسائل والمكالمات مشفّرة|الرسائل والمكالمات مشفرة|pesan dan panggilan dienkripsi|mesajlar ve aramalar uçtan uca şifrelidir|訊息和通話皆已端對端加密|メッセージと通話はエンドツーエンド暗号化|메시지와 통화는 종단간 암호화|ข้อความและการโทรได้รับการเข้ารหัส)/i;

interface RawHeader {
  a: number;
  b: number;
  c: number;
  aLen: number;
  /** "05/11/23": a leading zero on the first or second number of the date. */
  padded: boolean;
  hour: number;
  minute: number;
  second: number | null;
  ampm: 'a' | 'p' | null;
  /** False when the 12-hour marker came from a non-Latin header (Arabic, CJK): not a sign of US-style dates. */
  usStyle?: boolean;
  rest: string;
}

/** iOS with the Thai Buddhist calendar: "[3/18/2565 BE, 14:56:01]". The year is converted later. */
const BUDDHIST_MARK = /^(\[?[\d./-]*\d{4})\s?(?:BE|พ\.ศ\.)(?=[,\]\s])/;
/** Vietnamese iOS puts the time first: "[14:56:01, 3/18/22] Ana: ..." */
const TIME_FIRST = /^\[(\d{1,2}[:.]\d{2}(?:[:.]\d{2})?(?:\s?[AaPp]\.?\s?[Mm]\.?)?),\s+(\d{1,4}[./-]\d{1,2}[./-]\d{1,4})\]\s/;

function normalizeLine(line: string): string {
  return line.replace(/[  ]/g, ' ').replace(INVISIBLE, '').replace(BUDDHIST_MARK, '$1').replace(TIME_FIRST, '[$2, $1] ');
}

const ASCII_DIGITS: Record<string, string> = Object.fromEntries(
  [...'٠١٢٣٤٥٦٧٨٩'].map((c, i) => [c, String(i)]).concat([...'۰۱۲۳۴۵۶۷۸۹'].map((c, i) => [c, String(i)]))
);
const toAscii = (v: string) => v.replace(/[٠-٩۰-۹]/g, (c) => ASCII_DIGITS[c]);
const DG = '[\\d٠-٩۰-۹]';
/**
 * Headers the standard patterns do not read: Arabic-Indic digits and "،", Arabic ص/م for AM/PM,
 * a 12-hour marker written before the time (Chinese 上午/下午, Japanese 午前/午後, Korean 오전/오후),
 * and Korean "2024. 3. 15." dates. They are rewritten to the Android layout and read as usual.
 */
const EXOTIC_HEADER = new RegExp(
  String.raw`^\[?(${DG}{1,4})\s?([./-])\s?(${DG}{1,2})\s?\2\s?(${DG}{1,4})\.?[,،]?\s+(?:(午前|午後|上午|下午|오전|오후)\s?)?(${DG}{1,2})[:.](${DG}{2})(?:[:.](${DG}{2}))?(?:\s?(ص|م|AM|PM|am|pm))?(?:\]\s|\s[-–]\s)(.*)$`
);
function canonicalizeHeader(line: string): string | null {
  const m = EXOTIC_HEADER.exec(line);
  if (!m) return null;
  const marker = m[5] || m[9] || '';
  const ampm = /^(午前|上午|오전|ص|AM|am)$/.test(marker) ? ' AM' : marker ? ' PM' : '';
  const sec = m[8] ? `:${toAscii(m[8])}` : '';
  return `${toAscii(m[1])}/${toAscii(m[3])}/${toAscii(m[4])}, ${toAscii(m[6])}:${toAscii(m[7])}${sec}${ampm} - ${m[10]}`;
}

function matchHeader(line: string): { header: RawHeader; format: 'ios' | 'android' } | null {
  let ios = IOS_HEADER.exec(line);
  let m = ios || ANDROID_HEADER.exec(line);
  let exotic = false;
  if (!m) {
    const canon = canonicalizeHeader(line);
    if (canon) {
      ios = null;
      m = ANDROID_HEADER.exec(canon);
      exotic = true;
    }
  }
  if (!m) return null;
  return {
    format: ios ? 'ios' : 'android',
    header: {
      a: Number(m[1]),
      b: Number(m[2]),
      c: Number(m[3]),
      aLen: m[1].length,
      padded: /^0\d$/.test(m[1]) || /^0\d$/.test(m[2]),
      hour: Number(m[4]),
      minute: Number(m[5]),
      second: m[6] != null ? Number(m[6]) : null,
      ampm: m[7] ? (m[7].toLowerCase() as 'a' | 'p') : null,
      usStyle: !exotic,
      rest: m[8],
    },
  };
}

function inferDateOrder(headers: RawHeader[]): { order: DateOrder; guessed: boolean } {
  if (headers.some((h) => h.aLen === 4)) return { order: 'YMD', guessed: false };
  if (headers.some((h) => h.a > 12)) return { order: 'DMY', guessed: false };
  if (headers.some((h) => h.b > 12)) return { order: 'MDY', guessed: false };
  // Undecidable from the data (every day so far is <= 12). US phones pair month-first
  // dates with a 12-hour clock and write them without leading zeros ("1/5/23"); India,
  // the UK or Australia also use a 12-hour clock but pad day-first dates ("05/01/23").
  const us = headers.some((h) => h.ampm && h.usStyle !== false) && !headers.some((h) => h.padded);
  return { order: us ? 'MDY' : 'DMY', guessed: true };
}

function toTimestamp(h: RawHeader, order: DateOrder): number {
  let year: number, month: number, day: number;
  if (order === 'YMD') [year, month, day] = [h.a, h.b, h.c];
  else if (order === 'MDY') [month, day, year] = [h.a, h.b, h.c];
  else [day, month, year] = [h.a, h.b, h.c];
  if (year < 100) year += 2000;
  if (year > 2400) year -= 543; // Thai Buddhist era

  let hour = h.hour;
  if (h.ampm === 'p' && hour < 12) hour += 12;
  if (h.ampm === 'a' && hour === 12) hour = 0;
  return Date.UTC(year, month - 1, day, hour, h.minute, h.second ?? 0);
}

/** Splits "Ana: Hola" into author and text; system lines have no author. */
function splitAuthor(rest: string): { author: string | null; text: string } {
  const idx = rest.indexOf(': ');
  // Quotes before the colon mean a system line quoting user text,
  // e.g. 'Ana changed the subject to "Trip: July"'.
  if (idx > 0 && idx <= 80 && !/["“”«»„‘’]/.test(rest.slice(0, idx))) {
    return { author: rest.slice(0, idx).trim(), text: rest.slice(idx + 2) };
  }
  // A message whose whole text is empty ends with ":" and no space.
  if (rest.endsWith(':') && rest.length <= 81 && !rest.includes(' ')) {
    return { author: rest.slice(0, -1), text: '' };
  }
  return { author: null, text: rest };
}

function classify(msg: ChatMessage): ChatMessage {
  const text = msg.text.trim();
  const ios = IOS_ATTACHMENT.exec(text);
  const android = ios ? null : ANDROID_ATTACHMENT.exec(text);
  if (ios || android) {
    return { ...msg, attachment: (ios || android)![1].trim(), text: '' };
  }
  // A caption can follow an Android attachment on the next lines.
  const firstLine = text.split('\n')[0];
  const androidWithCaption = ANDROID_ATTACHMENT.exec(firstLine);
  if (androidWithCaption && text.includes('\n')) {
    return {
      ...msg,
      attachment: androidWithCaption[1],
      text: text.slice(firstLine.length + 1),
    };
  }
  if (/^<[^<>]{3,60}>$/.test(text) && OMITTED_WORDS.test(text)) {
    return { ...msg, mediaOmitted: true };
  }
  if (text.length < 60 && !text.includes('\n') && OMITTED_WORDS.test(text) && /^\S+\s\S+$/.test(text)) {
    // iOS writes "image omitted" / "imagen omitida" without angle brackets.
    return { ...msg, mediaOmitted: true };
  }
  if (DELETED_WORDS.test(text)) return { ...msg, deleted: true };
  // iOS puts the end-to-end encryption notice under the contact's name.
  if (ENCRYPTION_NOTICE.test(text)) return { ...msg, author: null };
  return msg;
}

export function parseChat(raw: string): ParsedChat {
  const lines = raw.replace(/\r\n?/g, '\n').split('\n');
  if (!raw.trim()) throw new ChatParseError('empty');

  // First pass: find header lines so the date order can be inferred globally.
  const entries: { header: RawHeader | null; line: string }[] = [];
  const formats = { ios: 0, android: 0 };
  for (const original of lines) {
    const line = normalizeLine(original);
    const hit = matchHeader(line);
    if (hit) formats[hit.format]++;
    entries.push({ header: hit?.header ?? null, line });
  }
  const headers = entries.filter((e) => e.header).map((e) => e.header!);
  if (headers.length === 0) throw new ChatParseError('not-whatsapp');

  const { order: dateOrder, guessed } = inferDateOrder(headers);
  const messages: ChatMessage[] = [];
  for (const { header, line } of entries) {
    if (header) {
      const { author, text } = splitAuthor(header.rest);
      messages.push({ time: toTimestamp(header, dateOrder), author, text });
    } else if (messages.length > 0) {
      messages[messages.length - 1].text += `\n${line}`;
    }
    // Lines before the first header (should not happen) are dropped.
  }

  const classified = messages.map((m) => classify({ ...m, text: m.text.replace(/\s+$/, '') }));
  const authors: string[] = [];
  for (const m of classified) if (m.author && !authors.includes(m.author)) authors.push(m.author);

  return {
    messages: classified,
    authors,
    format: formats.ios >= formats.android ? 'ios' : 'android',
    dateOrder,
    // Swapping only means something when the two numbers differ somewhere.
    dateOrderGuessed: guessed && headers.some((h) => h.a !== h.b),
    hasSeconds: headers.some((h) => h.second != null),
    hour12: headers.some((h) => h.ampm != null),
  };
}

/**
 * Swaps day and month on every message: the fix offered when the order was guessed
 * (dateOrderGuessed), where every day and month is <= 12 so both readings are valid dates.
 */
export function swapDayMonth<T extends ParsedChat>(chat: T): T {
  const swap = (t: number) => {
    const d = new Date(t);
    return Date.UTC(d.getUTCFullYear(), d.getUTCDate() - 1, d.getUTCMonth() + 1, d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds());
  };
  const flipped: DateOrder = chat.dateOrder === 'MDY' ? 'DMY' : chat.dateOrder === 'DMY' ? 'MDY' : chat.dateOrder;
  return { ...chat, dateOrder: flipped, messages: chat.messages.map((m) => ({ ...m, time: swap(m.time) })) };
}
