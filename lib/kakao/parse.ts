/**
 * Parser for KakaoTalk "Export chat" files: .txt (mobile and PC layouts) and .csv.
 *
 * Shapes handled (taken from KakaoTalk's documented/observed layouts, NOT yet
 * checked against a real export, see scripts/test-kakao.ts):
 *
 *   Mobile .txt   --------------- 2024년 3월 12일 화요일 ---------------
 *                 [민수] [오후 3:10] 안녕       (next lines without prefix = same message)
 *   PC / iOS .txt 2024. 3. 12. 오후 3:10, 민수 : 안녕
 *                 2024년 3월 12일 오후 3:10, 민수 : 안녕
 *   .csv          Date,User,Message  /  "2024-03-12 15:10:00","민수","안녕"
 *
 * Timestamps are wall-clock times built with Date.UTC, like the other parsers.
 */
import { ChatParseError, type ChatMessage, type ParsedChat } from '../whatsapp/parse';

const INVISIBLE = /[‎‏‪-‮⁦-⁩﻿]/g;
const MARK = String.raw`오전|오후|AM|PM|am|pm`;
const MOBILE = new RegExp(String.raw`^\[([^\]]+)\] \[(?:(${MARK})\s?)?(\d{1,2}):(\d{2})\] ?(.*)$`);
const INLINE_HEAD = String.raw`^(\d{4})\s*[.년/-]\s*(\d{1,2})\s*[.월/-]\s*(\d{1,2})\s*[.일]?\s*(?:(${MARK})\s?)?(\d{1,2}):(\d{2})(?::(\d{2}))?`;
const INLINE = new RegExp(`${INLINE_HEAD},\\s*(.+?) : (.*)$`);
const INLINE_SYS = new RegExp(`${INLINE_HEAD}:\\s+(.*)$`);
const DATE_SEP = /^(?:-{3,}\s*)?(\d{4})\s*년\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일(?:\s*\S{1,8}요일)?(?:\s*-{3,})?$/;

const MEDIA = /^(?:사진(?:\s*\d+장)?|동영상|이모티콘|음성메시지|보이스톡|파일:.*|연락처|위치|지도|Photo|Video|Emoticon|Voice message)$/i;
const DELETED = /^(?:삭제된 메시지입니다\.?|This message was deleted\.?)$/i;
const SYSTEM = /(?:님이|님을)\s*(?:들어왔|나갔|초대했|내보냈|입장|퇴장)|님과 카카오톡 대화|채팅방 관리자|메시지를 가리|joined|left the (?:chat|group)|invited/i;

function hour24(h: number, mark: string | undefined): number {
  if (!mark) return h;
  const pm = /^(오후|pm)$/i.test(mark);
  if (pm && h < 12) return h + 12;
  if (!pm && h === 12) return 0;
  return h;
}

function titleFromHeader(line: string): string | null {
  const s = line.trim();
  for (const p of [/^(.+?)\s*님과\s*카카오톡\s*대화$/, /^카카오톡\s*대화\s*[-–:]\s*(.+)$/, /^KakaoTalk\s+Chats?\s+with\s+(.+)$/i, /^(.+?)\s*님과의\s*카카오톡\s*대화$/]) {
    const m = p.exec(s);
    if (m) return m[1].trim();
  }
  return null;
}

/** Minimal CSV reader (quoted fields, "" escapes, newlines inside quotes). */
function readCsv(raw: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (q) {
      if (c === '"') {
        if (raw[i + 1] === '"') {
          cur += '"';
          i++;
        } else q = false;
      } else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') {
      row.push(cur);
      cur = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && raw[i + 1] === '\n') i++;
      row.push(cur);
      cur = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = [];
    } else cur += c;
  }
  row.push(cur);
  if (row.some((x) => x !== '')) rows.push(row);
  return rows;
}

const CSV_HEAD = /^\s*"?(?:date|날짜)"?\s*,\s*"?(?:user|사용자|name|이름)"?\s*,\s*"?(?:message|메시지|내용)"?\s*$/i;

export function looksLikeKakao(raw: string): boolean {
  const lines = raw.replace(/^﻿/, '').split(/\r\n?|\n/).slice(0, 80);
  const first = lines.find((l) => l.trim()) ?? '';
  if (CSV_HEAD.test(first)) return true;
  if (/카카오톡|KakaoTalk/i.test(first) && titleFromHeader(first) !== null) return true;
  let hits = 0;
  for (const l of lines) {
    const s = l.replace(INVISIBLE, '');
    if (MOBILE.test(s) && /오전|오후|AM|PM/i.test(s.slice(0, 40))) hits++;
    else if (INLINE.test(s) && /오전|오후/.test(s.slice(0, 40))) hits++;
  }
  return hits >= 2;
}

export function parseKakao(raw: string): ParsedChat & { title: string | null } {
  if (!raw.trim()) throw new ChatParseError('empty');
  const text = raw.replace(/^﻿/, '');
  const messages: ChatMessage[] = [];
  let title: string | null = null;
  let hasSeconds = false;
  let hour12 = false;

  const first = text.split(/\r\n?|\n/).find((l) => l.trim()) ?? '';
  if (CSV_HEAD.test(first)) {
    const rows = readCsv(text).slice(1);
    const dt = /^\s*(\d{4})\s*[.년/-]\s*(\d{1,2})\s*[.월/-]\s*(\d{1,2})\s*[.일]?\s*(?:(오전|오후|AM|PM|am|pm)\s?)?(\d{1,2}):(\d{2})(?::(\d{2}))?/;
    for (const r of rows) {
      const m = dt.exec(r[0] ?? '');
      if (!m) continue;
      if (m[4]) hour12 = true;
      if (m[7]) hasSeconds = true;
      const author = (r[1] ?? '').trim() || null;
      messages.push({ time: Date.UTC(+m[1], +m[2] - 1, +m[3], hour24(+m[5], m[4]), +m[6], m[7] ? +m[7] : 0), author, text: r.slice(2).join(',') });
    }
  } else {
    const lines = text.split(/\r\n?|\n/).map((l) => l.replace(INVISIBLE, ''));
    let y = 0, mo = 0, d = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (i < 4 && !title) {
        const t = titleFromHeader(line);
        if (t) {
          title = t;
          continue;
        }
      }
      const ds = DATE_SEP.exec(line.trim());
      if (ds) {
        [y, mo, d] = [+ds[1], +ds[2], +ds[3]];
        continue;
      }
      let m = INLINE.exec(line);
      if (m) {
        if (m[4]) hour12 = true;
        messages.push({ time: Date.UTC(+m[1], +m[2] - 1, +m[3], hour24(+m[5], m[4]), +m[6], m[7] ? +m[7] : 0), author: m[8].trim(), text: m[9] });
        continue;
      }
      m = INLINE_SYS.exec(line);
      if (m) {
        if (m[4]) hour12 = true;
        messages.push({ time: Date.UTC(+m[1], +m[2] - 1, +m[3], hour24(+m[5], m[4]), +m[6]), author: null, text: m[8] });
        continue;
      }
      m = MOBILE.exec(line);
      if (m && y) {
        if (m[2]) hour12 = true;
        messages.push({ time: Date.UTC(y, mo - 1, d, hour24(+m[3], m[2]), +m[4]), author: m[1].trim(), text: m[5] });
        continue;
      }
      if (!messages.length || !line.trim()) {
        // blank lines inside a message are kept; blank lines before any message are header noise
        if (messages.length && !line.trim()) messages[messages.length - 1].text += '\n';
        continue;
      }
      const last = messages[messages.length - 1];
      if (y && SYSTEM.test(line) && line.trim().length < 80 && last.text.endsWith('\n')) {
        messages.push({ time: last.time, author: null, text: line.trim() });
      } else last.text += `\n${line}`;
    }
  }

  if (!messages.length) throw new ChatParseError('not-whatsapp');

  const authors: string[] = [];
  const finished = messages.map((m) => {
    const text = m.text.replace(/\s+$/, '');
    const out: ChatMessage = { ...m, text };
    if (m.author && MEDIA.test(text.trim())) return { ...out, mediaOmitted: true };
    if (m.author && DELETED.test(text.trim())) return { ...out, deleted: true };
    return out;
  });
  for (const m of finished) if (m.author && !authors.includes(m.author)) authors.push(m.author);
  return { messages: finished, authors, format: 'kakao', dateOrder: 'YMD', hasSeconds, hour12, title };
}
