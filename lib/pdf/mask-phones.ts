import type { ChatMessage } from '@/lib/whatsapp/parse';

/**
 * Hides phone numbers in what the PDF draws, keeping their last two digits. Works on a copy:
 * the loaded chat and the fingerprint of the original file do not change.
 */
const D = '[0-9\\u0660-\\u0669\\u06f0-\\u06f9]';
/** What phones write between digits, invisible direction marks included. No line break, no "/" (dates). */
const SEP = '[ \\u00a0\\u202f\\u2009.()\\-\\u2010-\\u2013\\u200e\\u200f\\u202a-\\u202e\\u2066-\\u2069]{0,4}';
const CANDIDATE = new RegExp(`(?<![\\p{L}\\p{N}])[+(]{0,2}${D}(?:${SEP}${D}){6,}(?!${D})`, 'gu');
const DIGIT = new RegExp(D, 'g');
/** A numeric date at the start, with the hour that may follow it. */
const DATE = /^(?:(?:19|20)\d{2}[-. ]\d{1,2}[-. ]\d{1,2}|\d{1,2}[-. ]\d{1,2}[-. ](?:19|20)\d{2})(?!\d)(?: \d{1,2}(?!\d)(?=$))?/;
const IMAGE = /\.(jpe?g|png|webp)$/i;

function maskMatch(raw: string): string {
  const date = DATE.exec(raw);
  if (date) return date[0] + maskPhones(raw.slice(date[0].length));
  const count = raw.match(DIGIT)!.length;
  // "+", "00", "0" or "(" announce a phone number; a bare one needs 9 digits (Spain, India, USA...).
  const announced = /^[+(0\u0660\u06f0]/.test(raw);
  if (count < (announced ? 7 : 9)) return raw;
  let seen = 0;
  return raw.replace(DIGIT, (d) => (++seen > count - 2 ? d : '•'));
}

export function maskPhones(text: string): string {
  return text.replace(CANDIDATE, maskMatch);
}

export interface Maskable {
  title: string | null;
  authors: string[];
  messages: ChatMessage[];
  me: string | null;
  sourceName: string;
}

export function maskChat<T extends Maskable>(chat: T): T {
  // Two numbers may end with the same digits: a suffix keeps their senders apart.
  const names = new Map<string, string>();
  const used = new Set<string>();
  const nameOf = (author: string) => {
    let name = names.get(author);
    if (name === undefined) {
      const base = maskPhones(author);
      name = base;
      for (let n = 2; used.has(name); n++) name = `${base} (${n})`;
      used.add(name);
      names.set(author, name);
    }
    return name;
  };
  const authors = chat.authors.map(nameOf);
  return {
    ...chat,
    title: chat.title && maskPhones(chat.title),
    authors,
    me: chat.me && nameOf(chat.me),
    sourceName: maskPhones(chat.sourceName),
    messages: chat.messages.map((m) => ({
      ...m,
      author: m.author && nameOf(m.author),
      text: maskPhones(m.text),
      // Photos are looked up by file name; a contact card may be named after its number.
      attachment: m.attachment && !IMAGE.test(m.attachment) ? maskPhones(m.attachment) : m.attachment,
    })),
  };
}
