/**
 * What happens to a file dropped on the analyzer or the converter: which reader takes it,
 * what the visitor is told when it is refused, and which anonymous event is sent.
 * LINE fixtures follow LINE's layout (synthetic, plus the shapes of real exports in test-line.ts).
 */
import assert from 'node:assert/strict';
import { zipSync, strToU8 } from 'fflate';
import { decodeText, loadChatFile, loadChatFiles, LoadError, type LoadedChat } from '../lib/whatsapp/load';
import { analyzerFailEvent } from '../lib/track';
import { uiJa } from '../lib/i18n/ja';

const T = '\t';
const enc = (s: string) => new TextEncoder().encode(s);
const t = (ms: number) => new Date(ms).toISOString().slice(0, 16);
const load = (name: string, bytes: Uint8Array) => loadChatFile({ name, bytes });
let groups = 0;
const ok = (label: string) => {
  groups++;
  console.log(`  ok  ${label}`);
};

async function refused(name: string, bytes: Uint8Array): Promise<LoadError> {
  try {
    await load(name, bytes);
  } catch (e) {
    assert.ok(e instanceof LoadError, `${name}: ${e}`);
    return e;
  }
  throw new Error(`${name} was accepted`);
}

async function main() {
  // 1. Japanese Android: BOM, CRLF, (土), 午前/午後, tabs, sticker, call lines without brackets.
  const android = '\uFEFF' + [
    '[LINE] 田中とのトーク履歴', '保存日時：2026/12/19 22:10', '',
    '2026/12/19(土)', `午前9:05${T}田中${T}おはよう`, `午前12:03${T}ケン${T}お昼どうする？`, `午後3:12${T}田中${T}[スタンプ]`,
    `午後9:34${T}ケン${T}☎ 通話時間 0:42`, `午後9:40${T}田中が「家族」をグループに招待しました。`,
    '2026/12/20（日）', `午前0:05${T}ケン${T}[不在着信]`,
  ].join('\r\n');
  const a = await load('[LINE] 田中とのトーク.TXT', enc(android));
  assert.equal(a.app, 'line');
  assert.equal(a.title, '田中');
  assert.equal(a.messages.length, 6);
  assert.deepEqual(a.messages.map((m) => t(m.time)), ['2026-12-19T09:05', '2026-12-19T12:03', '2026-12-19T15:12', '2026-12-19T21:34', '2026-12-19T21:40', '2026-12-20T00:05']);
  assert.equal(a.messages[2].mediaOmitted, true);
  assert.equal(a.messages[4].author, null); // system line, no sender
  assert.deepEqual(a.authors, ['田中', 'ケン']);
  assert.ok(!a.messages.some((m) => /\r|\uFEFF/.test(m.text + (m.author ?? ''))));
  ok('LINE ja Android: BOM, CRLF, (土)/（日）, 午前/午後, tabs, system line');

  // 2. Japanese iOS: 24 h, quoted multi-line texts, media, unsent, a text that only starts with a quote.
  const ios = [
    '[LINE] 家族のトーク', '保存日時：2026/12/19 21:00', '',
    '2026.12.19 土曜日', `09:05${T}母${T}"今日は
早く帰る？
夕飯は7時"`, `09:06${T}ケン${T}[写真]`, `09:07${T}ケン${T}[動画]`, `09:08${T}母${T}[ボイスメッセージ]`,
    `09:09${T}ケン${T}[ファイル]`, `09:10${T}ケン${T}"了解"です`, `09:11${T}母${T}メッセージの送信を取り消しました`,
    `09:12${T}母がアルバム「旅行」を作成しました。`, `21:34${T}母${T}おやすみ`,
  ].join('\n');
  const b = await load('[LINE] 家族のトーク.txt', enc(ios));
  assert.equal(b.app, 'line');
  assert.equal(b.messages.length, 9);
  assert.equal(b.messages[0].text, '今日は\n早く帰る？\n夕飯は7時');
  assert.deepEqual(b.messages.slice(1, 5).map((m) => m.mediaOmitted), [true, true, true, true]);
  assert.equal(b.messages[5].text, '"了解"です'); // not taken for an open quote: the next lines stay messages
  assert.equal(b.messages[6].deleted, true);
  assert.equal(b.messages[7].author, null);
  assert.equal(t(b.messages[8].time), '2026-12-19T21:34');
  ok('LINE ja iOS: quoted multi-line, [写真]/[動画]/[ボイスメッセージ]/[ファイル], unsent, system line');

  // 3. No "[LINE]" header, even with a single message; YYYY-MM-DD; full-width spaces instead of tabs.
  const bare = await load('talk.txt', enc(['2026/12/19(土)', `21:34${T}田中${T}こんばんは`].join('\n')));
  assert.equal(bare.app, 'line');
  assert.equal(bare.messages.length, 1);
  const dashed = await load('talk.txt', enc(['2026-12-19', `09:05${T}田中${T}a`, `09:06${T}ケン${T}b`].join('\n')));
  assert.equal(t(dashed.messages[1].time), '2026-12-19T09:06');
  const wide = await load('talk.txt', enc(['2026/12/19(土)', '09:05\u3000田中\u3000おはよう\u3000ございます', '09:06\u3000ケン\u3000はい'].join('\n')));
  assert.deepEqual(wide.authors, ['田中', 'ケン']);
  assert.equal(wide.messages[0].text, 'おはよう\u3000ございます');
  ok('LINE ja without header, YYYY-MM-DD, full-width spaces as separators');

  // 4. Shift_JIS and UTF-16 files (re-saved on Windows) decode with the browser's TextDecoder.
  const sjisBytes = new Uint8Array([
    ...enc('2026/12/19('), 0x93, 0x79, ...enc(')\n09:05\t'), 0x93, 0x63, 0x92, 0x86, 0x09, 0x82, 0xa8, 0x82, 0xcd, 0x82, 0xe6, 0x82, 0xa4, 0x0a, // 田中 おはよう
    ...enc('09:06\tKen\tok\n'),
  ]);
  assert.equal(decodeText(sjisBytes).split('\n')[1], '09:05\t田中\tおはよう');
  const sj = await load('talk.txt', sjisBytes);
  assert.deepEqual(sj.authors, ['田中', 'Ken']);
  const u16 = new Uint8Array([0xff, 0xfe, ...Array.from(android.slice(1)).flatMap((c) => { const n = c.charCodeAt(0); return [n & 255, n >> 8]; })]);
  assert.equal((await load('talk.txt', u16)).messages.length, 6);
  // One bad byte in a UTF-8 file does not turn the whole file into Shift_JIS.
  const stray = new Uint8Array([...enc(android), 0xff]);
  assert.equal((await load('talk.txt', stray)).title, '田中');
  ok('Shift_JIS and UTF-16 decoding, a stray bad byte stays UTF-8');

  // 5. LINE in French and in English.
  const fr = await load('chat.txt', enc(['[LINE] Historique des discussions avec Ana', 'Enregistré le : 19/12/2026 22:10', '', 'sam. 19 déc. 2026', `09:05${T}Ana${T}Salut`, `21:34${T}Ken${T}Bonne nuit`, 'samedi 20 décembre 2026', `08:00${T}Ana${T}[Photo]`].join('\n')));
  assert.equal(fr.app, 'line');
  assert.equal(fr.title, 'Ana');
  assert.deepEqual(fr.messages.map((m) => t(m.time)), ['2026-12-19T09:05', '2026-12-19T21:34', '2026-12-20T08:00']);
  const frSlash = await load('chat.txt', enc(['[LINE] Historique des discussions avec Ana', 'sam., 19/12/2026', `09:05${T}Ana${T}Salut`].join('\n')));
  assert.equal(t(frSlash.messages[0].time), '2026-12-19T09:05');
  const en = await load('chat.txt', enc(['[LINE] Chat history with Ana', 'Saved on : 12/19/2026, 22:10', '', 'Sat, 12/19/2026', `9:05 AM${T}Ana${T}Hi`, `3:12 PM${T}Ken${T}"two\nlines"`].join('\n')));
  assert.equal(en.title, 'Ana');
  assert.deepEqual(en.messages.map((m) => t(m.time)), ['2026-12-19T09:05', '2026-12-19T15:12']);
  assert.equal(en.messages[1].text, 'two\nlines');
  ok('LINE in French (month names, dd/mm) and English (12 h, month first)');

  // 6. No regression: WhatsApp (fr, en, ja) and KakaoTalk still go to their own readers.
  const wa = async (text: string) => (await load('WhatsApp Chat with Ana.txt', enc(text))) as LoadedChat;
  const waFr = await wa('19/12/2026 09:05 - Ana: Salut\n19/12/2026 09:06 - Ken: Coucou');
  assert.equal(waFr.app, 'whatsapp');
  assert.equal(waFr.messages.length, 2);
  const waEn = await wa('[12/19/26, 9:05:10 AM] Ana: Hi\n[12/19/26, 3:12:00 PM] Ken: Yo');
  assert.equal(waEn.app, 'whatsapp');
  assert.equal(t(waEn.messages[1].time), '2026-12-19T15:12');
  const waJa = await wa('2026/12/19 9:05 - 田中: おはよう\n2026/12/19 21:34 - ケン: おやすみ');
  assert.equal(waJa.app, 'whatsapp');
  assert.deepEqual(waJa.authors, ['田中', 'ケン']);
  const kakao = await load('KakaoTalk.txt', enc(['민수님과 카카오톡 대화', '저장한 날짜 : 2026-12-19 10:00:00', '', '--------------- 2026년 12월 19일 토요일 ---------------', '[민수] [오후 3:10] 안녕', '[Ken] [오전 9:00] 사진'].join('\n')));
  assert.equal(kakao.app, 'kakao');
  const zipped = await load('WhatsApp Chat - Ana.zip', zipSync({ '_chat.txt': strToU8('[19/12/2026, 09:05:10] Ana: Hola\n[19/12/2026, 09:06:10] Juan: Hola'), 'IMG-1.jpg': new Uint8Array([0xff, 0xd8, 0xff]) }));
  assert.equal(zipped.app, 'whatsapp');
  assert.ok(zipped.media['IMG-1.jpg']);
  ok('WhatsApp fr/en/ja (.txt and .zip) and KakaoTalk unchanged');

  // 7. Refused files: the right message on /ja/ and the right event, never the WhatsApp-only text.
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46]);
  const heic = new Uint8Array([0, 0, 0, 24, ...enc('ftypheic'), 0, 0, 0, 0]);
  const pdf = enc('%PDF-1.7\n%\u00e2\u00e3\n1 0 obj');
  const cases: [string, Uint8Array, string, string][] = [
    ['Screenshot_20261219.png', png, 'not-text', 'fail_analyzer_ext_img'],
    ['IMG_0001.JPG', jpg, 'not-text', 'fail_analyzer_ext_img'],
    ['IMG_0002.HEIC', heic, 'not-text', 'fail_analyzer_ext_img'],
    ['talk.pdf', pdf, 'not-text', 'fail_analyzer_ext_pdf'],
    ['photos.zip', zipSync({ 'a.jpg': new Uint8Array([0xff, 0xd8, 0xff]) }), 'no-chat-file', 'fail_analyzer_ext_zip'],
    ['broken.zip', new Uint8Array([0x50, 0x4b, 3, 4, 1, 2, 3]), 'bad-zip', 'fail_analyzer_ext_zip'],
    ['memo.docx', zipSync({ 'word/document.xml': strToU8('<w:document/>') }), 'not-text', 'fail_analyzer_ext_other'],
    ['voice.m4a', new Uint8Array([0, 0, 0, 32, ...enc('ftypM4A '), 0, 0, 0, 0]), 'not-text', 'fail_analyzer_ext_other'],
    ['empty.txt', enc(' \r\n\uFEFF'), 'empty', 'fail_analyzer_empty'],
    ['short.txt', enc('こんにちは'), 'not-whatsapp', 'fail_analyzer_empty'],
    ['notes.txt', enc('買い物リスト\n牛乳\n卵\nパン\n明日の予定：10時に歯医者、そのあと買い物に行く'), 'not-whatsapp', 'fail_analyzer_unrecognized_line'],
  ];
  for (const [name, bytes, code, event] of cases) {
    const e = await refused(name, bytes);
    assert.equal(e.code, code, name);
    assert.equal(analyzerFailEvent(e.reason!, true), event, name);
    const shown = uiJa.tool.errors[e.code as keyof typeof uiJa.tool.errors];
    assert.ok(shown, name);
    if (e.code === 'not-text' || e.code === 'not-whatsapp') assert.match(shown, /LINE/, name);
    assert.ok(!/^[^L]*WhatsApp[^L]*$/.test(shown), `${name}: a WhatsApp-only message`);
  }
  assert.equal(analyzerFailEvent('unrecognized', false), 'fail_analyzer_unrecognized_other');
  assert.equal(analyzerFailEvent('read_error', true), 'fail_analyzer_read_error');
  // Several photos picked at once (Android share sheet): still the photo message.
  const many = await loadChatFiles([{ name: 'a.jpg', bytes: jpg }, { name: 'b.png', bytes: png }]).catch((e) => e);
  assert.equal(many.code, 'not-text');
  assert.equal(many.reason, 'ext_img');
  ok(`refused files: ${cases.length} kinds, Japanese messages and anonymous events`);

  console.log(`Import: ${groups} groups ok`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
