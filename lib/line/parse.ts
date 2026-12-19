/**
 * Parser for LINE "Save chat history" text files (.txt).
 *
 * Layout, as documented by LINE and seen in public samples (NOT yet checked
 * against a real export, see scripts/test-line.ts for the covered shapes):
 *
 *   [LINE] Chat history with Ana              <- title line, localised
 *   Saved on: 03/12/2024, 10:00               <- save date, localised
 *
 *   Tue, 03/12/2024                           <- one line per day, localised
 *   10:05<TAB>Ana<TAB>Hello                   <- time, sender, text (tabs)
 *   10:06<TAB>Ken<TAB>"two lines               <- multi-line texts are quoted
 *   second line"
 *   10:07<TAB>Ana joined the group.           <- no sender: system line
 *
 * The day line comes as 2024/03/12(火), 2024.03.12 Tuesday, Tue, 03/12/2024,
 * 2024年3月12日(火), 2024년 3월 12일 화요일, March 12, 2024... and Thai exports
 * count years in the Buddhist era (2567 = 2024). Times can carry a 12-hour
 * marker before or after (午前10:05, 오후 3:10, AM 10:05, 10:05 PM, 上午/下午).
 *
 * Like the WhatsApp parser, timestamps are wall-clock times built with
 * Date.UTC: the PDF shows exactly what the phone showed.
 */
import { ChatParseError, type ChatMessage, type ParsedChat } from '../whatsapp/parse';

const INVISIBLE = /[‎‏‪-‮⁦-⁩﻿]/g;
const AMPM = String.raw`AM|PM|am|pm|午前|午後|上午|下午|오전|오후`;
const TIME_LINE = new RegExp(String.raw`^(?:(${AMPM})\s?)?(\d{1,2}):(\d{2})(?:\s?(${AMPM}))?\t(.*)$`);
/** LINE for PC/Mac separates time, sender and text with spaces: "11:24 Ana Hello". */
const TIME_LINE_SPACED = new RegExp(String.raw`^(?:(${AMPM})\s?)?(\d{1,2}):(\d{2})(?:\s?(${AMPM}))? (\S.*)$`);

/**
 * A time, then a full-width space where the tab should be (a file re-saved by
 * an editor or a copy-paste): read as tabs. Only the two separators after the
 * time change, never a space inside the name or the text.
 */
const IDEOGRAPHIC_SEP = new RegExp(String.raw`^((?:(?:${AMPM})\s?)?\d{1,2}:\d{2}(?:\s?(?:${AMPM}))?)\u3000([^\t\u3000]+)\u3000`);
const clean = (l: string) => l.replace(INVISIBLE, '').replace(IDEOGRAPHIC_SEP, '$1\t$2\t');

const MONTHS: Record<string, number> = {
  january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3, april: 4, apr: 4, may: 5, june: 6, jun: 6,
  july: 7, jul: 7, august: 8, aug: 8, september: 9, sep: 9, sept: 9, october: 10, oct: 10, november: 11, nov: 11, december: 12, dec: 12,
  // French ("sam. 19 déc. 2026", "samedi 19 décembre 2026")
  janvier: 1, janv: 1, 'février': 2, fevrier: 2, 'févr': 2, fevr: 2, 'fév': 2, mars: 3, avril: 4, avr: 4, mai: 5, juin: 6,
  juillet: 7, juil: 7, 'août': 8, aout: 8, septembre: 9, octobre: 10, novembre: 11, 'décembre': 12, decembre: 12, 'déc': 12,
};
const month = (name: string) => MONTHS[name.toLowerCase().replace(/\.$/, '')];

/** One day line. */
interface DayLine {
  a: number;
  b: number;
  c: number;
  /** "known": year, month and day are certain (year first, or a month name). "ambiguous": day/month order must be inferred. */
  kind: 'known' | 'ambiguous';
  known?: [number, number, number];
  /** An English weekday name comes first ("Tue, 03/12/2024"): LINE's US layout, month first. */
  weekdayFirst: boolean;
}

function readDayLine(line: string): DayLine | null {
  const s = line.trim();
  if (s.length > 40 || s.includes('\t')) return null;
  // 2024年3月12日(火) / 2024년 3월 12일 화요일 / 2024.03.12 Tuesday / 2024/03/12(火)
  let m = /^(\d{4})\s*(?:年|년|[./-])\s*(\d{1,2})\s*(?:月|월|[./-])\s*(\d{1,2})\s*(?:日|일)?(?:\s*[(（]?\S{1,12}?[)）]?)?$/.exec(s);
  if (m) return { a: +m[1], b: +m[2], c: +m[3], kind: 'known', known: [+m[1], +m[2], +m[3]], weekdayFirst: false };
  // Tue, 03/12/2024 / 12/03/2024 (Tue) / 03/12/2024
  m = /^(?:([A-Za-zÀ-ÿ]{2,12}\.?,?)\s*)?(\d{1,2})[./-](\d{1,2})[./-](\d{4})(?:\s*[(（]?\S{1,12}?[)）]?)?$/.exec(s);
  if (m) return { a: +m[2], b: +m[3], c: +m[4], kind: 'ambiguous', weekdayFirst: !!m[1] };
  // Tuesday, March 12, 2024 / Mar 12, 2024
  m = /^(?:[A-Za-z]{2,10}\.?,?\s+)?([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/.exec(s);
  if (m && MONTHS[m[1].toLowerCase()]) return { a: 0, b: 0, c: 0, kind: 'known', known: [+m[3], MONTHS[m[1].toLowerCase()], +m[2]], weekdayFirst: false };
  // 12 March 2024 / sam. 19 déc. 2026 / samedi 19 décembre 2026
  m = /^(?:[A-Za-zÀ-ÿ]{2,10}\.?,?\s+)?(\d{1,2})(?:er)?\s+([A-Za-zÀ-ÿ]{3,10})\.?,?\s+(\d{4})$/.exec(s);
  if (m && month(m[2])) return { a: 0, b: 0, c: 0, kind: 'known', known: [+m[3], month(m[2]), +m[1]], weekdayFirst: false };
  return null;
}

const MEDIA_WORDS = [
  'photo', 'photos', 'picture', 'image', 'video', 'sticker', 'stickers', 'file', 'voice message', 'audio', 'contact', 'location', 'album', 'note', 'gif', 'slideshow',
  '写真', '画像', '動画', 'スタンプ', 'ファイル', 'ボイスメッセージ', '連絡先', '位置情報', 'アルバム', 'ノート',
  '사진', '동영상', '스티커', '이모티콘', '파일', '음성메시지', '연락처', '위치', '앨범',
  '照片', '圖片', '图片', '影片', '视频', '貼圖', '贴图', '檔案', '文件', '語音訊息', '语音消息', '聯絡資訊', '位置資訊', '相簿',
  'รูปภาพ', 'วิดีโอ', 'สติกเกอร์', 'ไฟล์', 'ข้อความเสียง', 'ข้อมูลติดต่อ', 'ตำแหน่ง', 'อัลบั้ม',
  'foto', 'stiker', 'pesan suara', 'kontak', 'lokasi',
];
const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const MEDIA = new RegExp(String.raw`^[\[［【(（]\s*(?:${MEDIA_WORDS.map(escape).join('|')})\s*[\]］】)）]$`, 'i');
const UNSENT =
  /^(?:you\s+)?unsent\s+a\s+message\.?$|^unsent\s+message\.?$|送信(?:を)?取り?消し|メッセージの送信取消|已收回(?:訊息|了訊息)|收回了(?:一則)?訊息|撤回了一条消息|메시지를?\s*전송\s*취소|ยกเลิกการส่งข้อความ|menarik pesan|pesan ditarik/i;

/** Title from the first line: "[LINE] Chat history with Ana" and its translations. */
function titleFromHeader(line: string): string | null {
  const s = line.replace(/^\s*\[LINE\]\s*/i, '').trim();
  const patterns = [
    /^chat history with\s+(.+)$/i,
    /^chat with\s+(.+)$/i,
    /^historique (?:de |des )?(?:la )?discussions? avec\s+(.+)$/i,
    /^discussion avec\s+(.+)$/i,
    /^(.+?)\s*とのトーク(?:履歴)?$/,
    /^(?:與|与|和)\s*(.+?)\s*的(?:聊天記錄|聊天记录|對話記錄)$/,
    /^(.+?)\s*와의\s*채팅(?:\s*기록)?$/,
    /^(?:ประวัติแชทกับ|แชทกับ)\s*(.+)$/,
    /^riwayat obrolan dengan\s+(.+)$/i,
  ];
  for (const p of patterns) {
    const m = p.exec(s);
    if (m) return m[1].trim();
  }
  return null;
}

/**
 * True when the text looks like a LINE export (checked before the WhatsApp parser gives up).
 * The "[LINE]" title line is enough; without it (a file trimmed by hand, some PC exports) a
 * day line and messages under it are. One "time<TAB>name<TAB>text" line is enough there:
 * no WhatsApp or KakaoTalk layout uses tabs.
 */
export function looksLikeLine(raw: string): boolean {
  const lines = raw.replace(/^\uFEFF/, '').split(/\r\n?|\n/).slice(0, 80).map(clean);
  const first = lines.find((l) => l.trim());
  if (first && /^\s*\[LINE\]/i.test(first)) return true;
  let days = 0;
  let msgs = 0;
  let tabbed = 0;
  for (const l of lines) {
    if (readDayLine(l)) days++;
    else if (TIME_LINE.test(l)) {
      msgs++;
      if (TIME_LINE.exec(l)![5].includes('\t')) tabbed++;
    } else if (TIME_LINE_SPACED.test(l)) msgs++;
  }
  return days >= 1 && (msgs >= 2 || tabbed >= 1);
}

/** A quote in the text that is not doubled ("" is LINE's escaped quote). */
const loneQuote = (s: string) => s.replace(/""/g, '').includes('"');

/**
 * Sender names in the PC layout, where nothing marks where the name ends ("11:24 Ana Lee Hello").
 * A name is the longest run of 1 to 3 leading words that starts at least half of the lines
 * beginning with its first word, and at least two lines.
 */
function spacedAuthors(rests: string[]): (rest: string) => { author: string | null; text: string } {
  const count = new Map<string, number>();
  for (const r of rests) {
    const words = r.split(' ');
    for (let n = 1; n <= Math.min(3, words.length - 1); n++) {
      const k = words.slice(0, n).join(' ');
      count.set(k, (count.get(k) ?? 0) + 1);
    }
  }
  return (rest) => {
    const words = rest.split(' ');
    // One word only: a system line ("Ana joined the group" is written without spaces in CJK).
    if (words.length < 2) return { author: null, text: rest };
    const base = count.get(words[0]) ?? 0;
    let n = 1;
    for (let k = 2; k <= Math.min(3, words.length - 1); k++) {
      const c = count.get(words.slice(0, k).join(' ')) ?? 0;
      if (c >= 2 && c * 2 >= base) n = k;
      else break;
    }
    return { author: words.slice(0, n).join(' '), text: words.slice(n).join(' ') };
  };
}

export function parseLine(raw: string): ParsedChat & { title: string | null } {
  if (!raw.trim()) throw new ChatParseError('empty');
  const lines = raw.replace(/\r\n?/g, '\n').split('\n').map(clean);

  // First pass: the day lines, so the day/month order of "03/12/2024" can be inferred from the whole file.
  const dayAt: (DayLine | null)[] = lines.map((l) => readDayLine(l));
  // PC/Mac exports use spaces instead of tabs; only used when no tabbed message line exists.
  const spaced = !lines.some((l, i) => !dayAt[i] && TIME_LINE.test(l));
  const spacedRests = spaced
    ? lines.filter((l, i) => !dayAt[i]).map((l) => TIME_LINE_SPACED.exec(l)?.[5]).filter((r): r is string => !!r)
    : [];
  const splitSpaced = spacedAuthors(spacedRests);
  const ambiguous = dayAt.filter((d): d is DayLine => !!d && d.kind === 'ambiguous');
  const order: 'DMY' | 'MDY' = ambiguous.some((d) => d.a > 12)
    ? 'DMY'
    : ambiguous.some((d) => d.b > 12)
      ? 'MDY'
      : ambiguous.some((d) => d.weekdayFirst)
        ? 'MDY'
        : 'DMY';

  let year = 0;
  let month = 0;
  let day = 0;
  let haveDay = false;
  let title: string | null = null;
  let hour12 = false;
  const messages: ChatMessage[] = [];
  let open = false; // inside a quoted multi-line message

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i < 4 && /^\s*\[LINE\]/i.test(line)) {
      title = titleFromHeader(line);
      continue;
    }
    if (open) {
      const closes = /"\s*$/.test(line) && !/(?:^|[^"])(?:"")*"\s*$/.test(line) === false;
      messages[messages.length - 1].text += `\n${closes ? line.replace(/"\s*$/, '') : line}`;
      if (closes) open = false;
      continue;
    }
    const d = dayAt[i];
    if (d) {
      if (d.kind === 'known') [year, month, day] = d.known!;
      else {
        [month, day] = order === 'MDY' ? [d.a, d.b] : [d.b, d.a];
        year = d.c;
      }
      if (year > 2400) year -= 543; // Thai Buddhist era
      haveDay = true;
      continue;
    }
    const t = spaced ? TIME_LINE_SPACED.exec(line) : TIME_LINE.exec(line);
    if (t && haveDay) {
      const marker = (t[1] || t[4] || '').toLowerCase();
      let hour = Number(t[2]);
      if (marker) {
        hour12 = true;
        const pm = marker === 'pm' || marker === '午後' || marker === '下午' || marker === '오후';
        if (pm && hour < 12) hour += 12;
        // Japanese LINE writes the noon hour as 午前12:xx (12:03 in the PC export of the
        // same chat), so only the Western "12:xx AM" means just after midnight.
        if (!pm && hour === 12 && marker !== '午前') hour = 0;
      }
      const rest = t[5];
      const tab = rest.indexOf('\t');
      let author: string | null = null;
      let text = rest;
      if (spaced) ({ author, text } = splitSpaced(rest));
      else if (tab >= 0) {
        author = rest.slice(0, tab).trim() || null;
        text = rest.slice(tab + 1);
      }
      let quoted = false;
      if (author && text.startsWith('"')) {
        const body = text.slice(1);
        if (/"\s*$/.test(body) && !loneQuote(body.replace(/"\s*$/, ''))) text = body.replace(/"\s*$/, '');
        // Opens a quoted multi-line text only if no lone quote follows: a one-line text that merely
        // starts with a quote ("了解"です) must not swallow the rest of the file.
        else if (!loneQuote(body)) {
          quoted = true;
          text = body;
        }
      }
      messages.push({ time: Date.UTC(year, month - 1, day, hour, Number(t[3])), author, text });
      open = quoted;
      continue;
    }
    // Any other line continues the message above (an unquoted multi-line text).
    if (messages.length > 0 && line.trim()) messages[messages.length - 1].text += `\n${line}`;
  }

  if (messages.length === 0) throw new ChatParseError('not-whatsapp');

  const authors: string[] = [];
  const finished = messages.map((m) => {
    const text = m.text.replace(/""/g, '"').replace(/\s+$/, '');
    const trimmed = text.trim();
    const out: ChatMessage = { ...m, text };
    if (m.author && MEDIA.test(trimmed)) return { ...out, mediaOmitted: true };
    if (m.author && UNSENT.test(trimmed)) return { ...out, deleted: true };
    return out;
  });
  for (const m of finished) if (m.author && !authors.includes(m.author)) authors.push(m.author);

  return { messages: finished, authors, format: 'line', dateOrder: order, hasSeconds: false, hour12, title };
}
