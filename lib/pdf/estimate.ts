/**
 * Number of pages a chat PDF will have, estimated from the layout of
 * lib/pdf/ChatDocument.tsx without drawing it (the full PDF is only built
 * once paid). Calibrated against real renders (scripts/test-estimate.ts):
 * meant to be right within a page or two, never to promise fewer pages.
 */
import type { ChatMessage } from '@/lib/whatsapp/parse';

/** A4 height minus the top and bottom page padding, in points. */
const USABLE = 842 - 54 - 54;
/** Characters per line in a bubble (78 % of the page width, 10 pt Noto Sans). */
const CHARS_PER_LINE = 62;
const LINE = 15;
const BUBBLE = 46; // padding, author line, time line, margin
const DAY = 40; // date separator between days
const SYSTEM = 20;
const PHOTO = 215; // average drawn photo
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

export function estimatePages(messages: Pick<ChatMessage, 'time' | 'text' | 'author' | 'attachment'>[], opts: { photos?: boolean; cover?: boolean } = {}): number {
  let height = 0;
  let lastDay = '';
  for (const m of messages) {
    const day = new Date(m.time).toISOString().slice(0, 10);
    if (day !== lastDay) {
      lastDay = day;
      height += DAY;
    }
    if (m.author == null) {
      height += SYSTEM;
      continue;
    }
    const lines = (m.text || '').split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / CHARS_PER_LINE)), 0);
    height += BUBBLE + LINE * Math.max(1, lines);
    if (opts.photos && m.attachment && IMAGE_EXT.test(m.attachment)) height += PHOTO;
  }
  return Math.max(1, Math.ceil(height / USABLE)) + (opts.cover ? 1 : 0);
}
