/** LINE parser on synthetic fixtures (no real export was available: shapes follow LINE's documented layout). */
import assert from 'node:assert/strict';
import { looksLikeLine, parseLine } from '../lib/line/parse';
import { parseChat } from '../lib/whatsapp/parse';

const T = '\t';
const t = (ms: number) => new Date(ms).toISOString().slice(0, 16);

// Japanese, year-first day line, 24 h
const ja = ['[LINE] 田中とのトーク履歴', '保存日時：2024/03/12 10:00', '', '2024/03/12(火)', `09:15${T}田中${T}おはよう`, `09:16${T}ケン${T}"一行目`, '二行目"', `09:17${T}ケン${T}[スタンプ]`, `09:18${T}田中${T}[写真]`, `09:19${T}田中が参加しました。`, '2024/03/13(水)', `00:05${T}ケン${T}メッセージの送信を取り消しました`].join('\n');
assert.ok(looksLikeLine(ja));
const a = parseLine(ja);
assert.equal(a.title, '田中');
assert.equal(a.messages.length, 6);
assert.equal(t(a.messages[0].time), '2024-03-12T09:15');
assert.equal(a.messages[1].text, '一行目\n二行目');
assert.equal(a.messages[2].mediaOmitted, true);
assert.equal(a.messages[3].mediaOmitted, true);
assert.equal(a.messages[4].author, null);
assert.equal(a.messages[5].deleted, true);
assert.deepEqual(a.authors, ['田中', 'ケン']);

// English, US layout with weekday first, month/day inferred, PM
const en = ['[LINE] Chat history with Ana', 'Saved on: 03/14/2024, 10:00', '', 'Tue, 03/12/2024', `PM 3:10${T}Ana${T}Hi "there"`, `10:07 AM${T}Ken${T}"Quoted ""word"""`, `12:30 AM${T}Ken${T}[Photo]`].join('\n');
const b = parseLine(en);
assert.equal(b.title, 'Ana');
assert.equal(b.dateOrder, 'MDY');
assert.equal(b.hour12, true);
assert.equal(t(b.messages[0].time), '2024-03-12T15:10');
assert.equal(b.messages[0].text, 'Hi "there"');
assert.equal(b.messages[1].text, 'Quoted "word"');
assert.equal(t(b.messages[2].time), '2024-03-12T00:30');
assert.equal(b.messages[2].mediaOmitted, true);

// Day first, proven by a day > 12
const dmy = ['[LINE] Chat history with Ana', '13/03/2024', `10:00${T}Ana${T}x`, `10:01${T}Ken${T}y`].join('\n');
assert.equal(t(parseLine(dmy).messages[0].time), '2024-03-13T10:00');

// Thai Buddhist year, Korean day line with AM/PM
const th = ['[LINE] แชทกับ สมชาย', '12/03/2567', `10:00${T}สมชาย${T}สวัสดี`].join('\n');
assert.equal(t(parseLine(th).messages[0].time), '2024-03-12T10:00');
const ko = ['[LINE] 민수와의 채팅', '2024.03.12 화요일', `오후 3:10${T}민수${T}안녕`, `오전 12:05${T}민수${T}[사진]`].join('\n');
const k = parseLine(ko);
assert.equal(k.title, '민수');
assert.equal(t(k.messages[0].time), '2024-03-12T15:10');
assert.equal(t(k.messages[1].time), '2024-03-12T00:05');
assert.equal(k.messages[1].mediaOmitted, true);

// Not LINE: WhatsApp stays WhatsApp, junk is rejected
const wa = '[12/03/2024, 09:15:10] Ana: Hola\n[12/03/2024, 09:16:10] Juan: Hola';
assert.equal(looksLikeLine(wa), false);
assert.equal(parseChat(wa).messages.length, 2);
assert.equal(looksLikeLine('hello\nworld'), false);
assert.throws(() => parseLine('[LINE] Chat history with Ana\nnothing'), /not-whatsapp|ChatParseError/);
// The loader picks the LINE reader from the content, whatever the file name.
void (async () => {
  const { loadChatFile } = await import('../lib/whatsapp/load');
  const loaded = await loadChatFile({ name: '[LINE] Chat history with Ana.txt', bytes: new TextEncoder().encode(en) });
  assert.equal(loaded.app, 'line');
  assert.equal(loaded.title, 'Ana');
  assert.deepEqual(loaded.media, {});
  console.log('LINE loader: app=line, no media');
})();
// Real exports from line2json (MIT, github.com/arrow2nd/line2json): the same chat from
// LINE mobile (12-hour, tabs) and LINE for PC (24-hour, spaces).
const jaMobile = ['[LINE] テストとのトーク履歴', '保存日時：2021/04/30 午後1:16', '', '2021/1/1(金)', `午前11:24${T}A${T}[動画]`, `午前11:27${T}B${T}[プレゼント]`, `午前12:03${T}A${T}あいうえお`, `午後5:38${T}B${T}"かきくけこ`, 'さしすせそ"'].join('\n');
const m = parseLine(jaMobile);
assert.equal(t(m.messages[2].time), '2021-01-01T12:03'); // 午前12:03 is noon in LINE's layout
assert.equal(t(m.messages[3].time), '2021-01-01T17:38');
assert.equal(m.messages[3].text, 'かきくけこ\nさしすせそ');
const jaPc = ['2021.1.1 金曜日', '11:24 A [動画]', '12:03 A あいうえお', '12:30 Bがメッセージの送信を取り消しました', '17:38 B かきくけこ', 'さしすせそ'].join('\n');
assert.ok(looksLikeLine(jaPc));
const pc = parseLine(jaPc);
assert.deepEqual(pc.authors, ['A', 'B']);
assert.equal(t(pc.messages[1].time), '2021-01-01T12:03');
assert.equal(pc.messages[2].author, null);
assert.equal(pc.messages[3].text, 'かきくけこ\nさしすせそ');
// PC layout in English, with a two-word sender (line-chat-parser sample, MIT, github.com/meyfa/line-chat-parser).
const enPc = ['2017.09.02 Saturday', '16:23 Bob Lee Today I found something', '16:25 Alice Whaaat', '16:26 Bob Lee Yeah', '16:27 Alice ok then', '16:28 Bob Lee [Photo]'].join('\n');
const e = parseLine(enPc);
assert.deepEqual(e.authors, ['Bob Lee', 'Alice']);
assert.equal(e.messages[0].text, 'Today I found something');
assert.equal(e.messages[3].text, 'ok then');
assert.equal(e.messages[4].mediaOmitted, true);
console.log('LINE parser: 7 groups ok');
