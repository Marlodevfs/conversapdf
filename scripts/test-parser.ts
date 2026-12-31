/**
 * Parser tests on hand-written samples that follow the real export formats.
 * Run: npm run test:parser
 */
import assert from 'node:assert/strict';
import { zipSync, strToU8 } from 'fflate';
import { parseChat } from '../lib/whatsapp/parse';
import { loadChatFile, loadChatFiles, titleFromFileName } from '../lib/whatsapp/load';

const fmt = (t: number) => new Date(t).toISOString().slice(0, 19).replace('T', ' ');
let passed = 0;
function test(name: string, fn: () => void | Promise<void>) {
  return Promise.resolve(fn()).then(
    () => {
      passed++;
      console.log(`  ok  ${name}`);
    },
    (e) => {
      console.error(`  FAIL ${name}\n`, e);
      process.exitCode = 1;
    }
  );
}

const LRM = '‎';
const NNBSP = ' ';

const iosSpanish = [
  `[12/03/2024, 09:15:02] Ana López: ${LRM}Los mensajes y las llamadas están cifrados de extremo a extremo.`,
  `[12/03/2024, 09:15:02] Ana López: Hola Juan, ¿te viene bien el viernes?`,
  `[12/03/2024, 09:16:40] Juan: Sí, perfecto 👍`,
  `Te llamo luego`,
  `y lo hablamos`,
  `${LRM}[13/03/2024, 18:20:11] Juan: ${LRM}<adjunto: 00000007-PHOTO-2024-03-13-18-20-11.jpg>`,
  `${LRM}[13/03/2024, 18:21:00] Ana López: ${LRM}imagen omitida`,
  `[13/03/2024, 18:22:30] Juan: ${LRM}Se eliminó este mensaje.`,
  `[14/03/2024, 07:05:00] Ana López: Precio: 25 €`,
].join('\n');

const androidPortuguese = [
  `15/03/24 21:04 - As mensagens e as chamadas são protegidas com a criptografia de ponta a ponta.`,
  `15/03/24 21:04 - Maria criou o grupo "Viagem: julho"`,
  `15/03/24 21:05 - Maria: Oi gente!`,
  `15/03/24 21:06 - Pedro Silva: IMG-20240315-WA0003.jpg (arquivo anexado)`,
  `Olha a praia`,
  `16/03/24 08:00 - Pedro Silva: <Mídia oculta>`,
].join('\n');

const iosEnglishUS = [
  `[3/5/24, 2:05:23${NNBSP}PM] Mike: Hey`,
  `[3/14/24, 12:01:00${NNBSP}AM] Sara: Happy pi day`,
  `[3/14/24, 12:30:00${NNBSP}PM] Mike: ${LRM}<attached: 00000012-AUDIO-2024-03-14-12-30-00.opus>`,
].join('\n');

const androidSpanish12h = [
  `5/1/2024, 10:15 p. m. - Lucía: Buenas noches`,
  `20/1/2024, 7:03 a. m. - Lucía: Buenos días`,
  `20/1/2024, 12:10 a. m. - Lucía: medianoche`,
].join('\n');

const androidItalian = [`14/02/24, 20:30 – Giulia: Ciao!`, `14/02/24, 20:31 – Marco: <Media omessi>`].join('\n');

const iosGermanDots = [`[24.12.23, 18:00:00] Opa: Frohe Weihnachten`, `[25.12.23, 09:30:12] Lena: Danke!`].join(
  '\n'
);

const androidFrench = [
  `01/04/2024 à 10:00 - Hors format`, // not a header (Android FR uses "01/04/2024 10:00 - ")
  `01/04/2024 10:00 - Chloé: Salut`,
  `01/04/2024 10:01 - Chloé: VID-20240401-WA0001.mp4 (fichier joint)`,
].join('\n');

const iso = [`[2024-06-01, 10:00:00] Kim: Hi`, `[2024-06-02, 11:30:00] Lee: Hello`].join('\n');

async function main() {
  console.log('WhatsApp parser');

  await test('iOS Spanish: dates, multiline, attachment, omitted, deleted', () => {
    const c = parseChat(iosSpanish);
    assert.equal(c.format, 'ios');
    assert.equal(c.dateOrder, 'DMY');
    assert.equal(c.hasSeconds, true);
    assert.deepEqual(c.authors, ['Ana López', 'Juan']);
    assert.equal(c.messages.length, 7);
    assert.equal(c.messages[0].author, null, 'encryption notice is a system line');
    assert.equal(fmt(c.messages[1].time), '2024-03-12 09:15:02');
    assert.equal(c.messages[2].text, 'Sí, perfecto 👍\nTe llamo luego\ny lo hablamos');
    assert.equal(c.messages[3].attachment, '00000007-PHOTO-2024-03-13-18-20-11.jpg');
    assert.equal(c.messages[4].mediaOmitted, true);
    assert.equal(c.messages[5].deleted, true);
    assert.equal(c.messages[6].text, 'Precio: 25 €');
  });

  await test('Android Portuguese: system lines, quoted colon, attachment with caption', () => {
    const c = parseChat(androidPortuguese);
    assert.equal(c.format, 'android');
    assert.equal(c.messages[0].author, null);
    assert.equal(c.messages[1].author, null, 'quoted "Viagem: julho" must stay a system line');
    assert.equal(c.messages[2].author, 'Maria');
    assert.equal(c.messages[3].attachment, 'IMG-20240315-WA0003.jpg');
    assert.equal(c.messages[3].text, 'Olha a praia');
    assert.equal(c.messages[4].mediaOmitted, true);
    assert.equal(fmt(c.messages[2].time), '2024-03-15 21:05:00');
    assert.deepEqual(c.authors, ['Maria', 'Pedro Silva']);
  });

  await test('iOS English US: month first, 12-hour clock with narrow space', () => {
    const c = parseChat(iosEnglishUS);
    assert.equal(c.dateOrder, 'MDY');
    assert.equal(c.hour12, true);
    assert.equal(fmt(c.messages[0].time), '2024-03-05 14:05:23');
    assert.equal(fmt(c.messages[1].time), '2024-03-14 00:01:00');
    assert.equal(fmt(c.messages[2].time), '2024-03-14 12:30:00');
    assert.equal(c.messages[2].attachment, '00000012-AUDIO-2024-03-14-12-30-00.opus');
  });

  await test('Android Spanish 12h ("p. m."), day first detected from 20/1', () => {
    const c = parseChat(androidSpanish12h);
    assert.equal(c.dateOrder, 'DMY');
    assert.equal(fmt(c.messages[0].time), '2024-01-05 22:15:00');
    assert.equal(fmt(c.messages[1].time), '2024-01-20 07:03:00');
    assert.equal(fmt(c.messages[2].time), '2024-01-20 00:10:00');
  });

  await test('Android Italian with en dash, omitted media', () => {
    const c = parseChat(androidItalian);
    assert.equal(c.messages.length, 2);
    assert.equal(c.messages[1].mediaOmitted, true);
  });

  await test('iOS German with dotted dates', () => {
    const c = parseChat(iosGermanDots);
    assert.equal(fmt(c.messages[0].time), '2023-12-24 18:00:00');
    assert.equal(c.messages[1].text, 'Danke!');
  });

  await test('Android French without comma; stray line appended to nothing', () => {
    const c = parseChat(androidFrench);
    assert.equal(c.messages.length, 2);
    assert.equal(c.messages[1].attachment, 'VID-20240401-WA0001.mp4');
  });

  await test('ISO dates (year first)', () => {
    const c = parseChat(iso);
    assert.equal(c.dateOrder, 'YMD');
    assert.equal(fmt(c.messages[1].time), '2024-06-02 11:30:00');
  });

  await test('Rejects text that is not a WhatsApp export', () => {
    assert.throws(() => parseChat('hello\nworld'), /not-whatsapp/);
    assert.throws(() => parseChat('   '), /empty/);
  });

  await test('Zip export: finds _chat.txt and media, hashes the file', async () => {
    const zip = zipSync({
      '_chat.txt': strToU8(iosSpanish),
      '00000007-PHOTO-2024-03-13-18-20-11.jpg': new Uint8Array([0xff, 0xd8, 0xff, 0xd9]),
    });
    const c = await loadChatFile({ name: 'WhatsApp Chat - Juan.zip', bytes: zip });
    assert.equal(c.messages.length, 7);
    assert.ok(c.media['00000007-PHOTO-2024-03-13-18-20-11.jpg']);
    assert.match(c.sha256, /^[0-9a-f]{64}$/);
  });

  await test('Android separate files: .txt plus photos selected together', async () => {
    const c = await loadChatFiles([
      { name: 'IMG-20240315-WA0003.jpg', bytes: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]) },
      { name: 'Conversa do WhatsApp com Maria.txt', bytes: strToU8(androidPortuguese) },
    ]);
    assert.equal(c.title, 'Maria');
    assert.ok(c.media['IMG-20240315-WA0003.jpg']);
    assert.equal(c.messages[3].attachment, 'IMG-20240315-WA0003.jpg');
  });


  // Meta escapes every UTF-8 byte of non-ASCII text on its own ("é" -> "Ã©").
  const mojibake = (str: string) => Array.from(new TextEncoder().encode(str), (b) => String.fromCharCode(b)).join('');
  const igThread = (title: string, msgs: any[]) =>
    JSON.stringify({ participants: [{ name: mojibake('Léa') }, { name: 'Marc' }], title: mojibake(title), messages: msgs, thread_path: 'inbox/x' });
  const t0 = Date.UTC(2025, 5, 1, 10, 0, 0);
  const igZip = zipSync({
    'your_instagram_activity/messages/inbox/lea_123/message_1.json': strToU8(
      igThread('Léa', [
        { sender_name: 'Marc', timestamp_ms: t0 + 4000, content: mojibake('Marc a envoyé une pièce jointe.'), share: { link: 'https://www.instagram.com/reel/AbC/?id=123_456', share_text: 'caption' } },
        { sender_name: 'Marc', timestamp_ms: t0 + 3000, content: mojibake('À demain 😀') },
        { sender_name: mojibake('Léa'), timestamp_ms: t0 + 2000, photos: [{ uri: 'your_instagram_activity/messages/inbox/lea_123/photos/111.jpg' }] },
        { sender_name: mojibake('Léa'), timestamp_ms: t0 + 1000, content: 'Salut', share: { link: 'https://example.com/a' } },
      ])
    ),
    'your_instagram_activity/messages/inbox/lea_123/message_2.json': strToU8(
      igThread('Léa', [{ sender_name: 'Marc', timestamp_ms: t0, content: 'Premier', is_unsent: false }])
    ),
    'your_instagram_activity/messages/inbox/lea_123/photos/111.jpg': new Uint8Array([0xff, 0xd8, 0xff, 0xd9]),
    'your_instagram_activity/messages/inbox/bob_456/message_1.json': strToU8(
      igThread('Bob', [{ sender_name: 'Bob', timestamp_ms: t0 - 9e9, content: 'old' }])
    ),
    'your_instagram_activity/messages/inbox/bob_456/photos/999.jpg': new Uint8Array([1, 2, 3]),
    'personal_information/personal_information.json': strToU8('{"profile_user":[]}'),
  });

  await test('Instagram export: thread choice, mojibake, order, photos', async () => {
    let offered: any[] = [];
    const c = await loadChatFile(
      { name: 'instagram-marc-2025.zip', bytes: igZip },
      { pickThread: async (threads) => ((offered = threads), threads.find((t) => t.title === 'Léa')!.id) }
    );
    assert.deepEqual(offered.map((t) => t.title), ['Léa', 'Bob']); // most recent first
    assert.equal(c.app, 'instagram');
    assert.equal(c.title, 'Léa');
    assert.deepEqual(c.authors, ['Marc', 'Léa']);
    assert.deepEqual(c.messages.map((m) => m.text), ['Premier', 'Salut\nhttps://example.com/a', '', 'À demain 😀', 'https://www.instagram.com/reel/AbC/']);
    assert.equal(c.messages[2].attachment, '111.jpg');
    assert.ok(c.media['111.jpg']);
    assert.equal(c.media['999.jpg'], undefined); // other threads' media stay compressed
    assert.equal(c.sourceName, 'message_1.json (+1)');
    assert.ok(c.messages[0].time < c.messages[3].time);
  });

  await test('Messenger encrypted chat download, single JSON file', async () => {
    const c = await loadChatFiles([
      {
        name: 'messages.json',
        bytes: strToU8(
          JSON.stringify({
            participants: ['Ana', 'Tom'],
            threadName: 'Ana',
            messages: [
              { senderName: 'Ana', timestamp: t0, text: 'Coucou ça va ?', media: [], isUnsent: false },
              { senderName: 'Tom', timestamp: t0 + 5000, text: '', media: [], isUnsent: true },
            ],
          })
        ),
      },
    ]);
    assert.equal(c.app, 'meta');
    assert.equal(c.messages[0].text, 'Coucou ça va ?');
    assert.equal(c.messages[1].deleted, true);
  });

  await test('Instagram export with several threads needs a choice', async () => {
    await assert.rejects(loadChatFile({ name: 'ig.zip', bytes: igZip }), (e: any) => e.code === 'cancelled');
  });

  const snap = (From: string, sec: number, type: string, Content: string, extra: object = {}) => ({
    From, 'Media Type': type, Created: `2026-10-21 19:20:${String(sec).padStart(2, '0')} UTC`, Content, 'Conversation Title': null, IsSender: From === 'marc_b', 'Created(microseconds)': Date.UTC(2026, 9, 21, 19, 20, sec), IsSaved: true, 'Media IDs': '', ...extra,
  });
  const uuid = '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed';
  const snapChats = {
    lea_k: [
      snap('lea_k', 9, 'STATUSERASEDMESSAGE', ''),
      snap('marc_b', 8, 'STATUSCALLMISSEDAUDIO', ''),
      snap('lea_k', 7, 'NOTE', '', { 'Media IDs': 'b~absent' }),
      snap('marc_b', 5, 'MEDIA', '', { 'Media IDs': 'b~one | b~two' }),
      snap('marc_b', 3, 'TEXT', 'À demain 😀'),
      snap('lea_k', 1, 'TEXT', 'Coucou'),
    ],
    [uuid]: [snap('tom', 0, 'TEXT', 'Vieux', { 'Conversation Title': 'Ski', Created: '2025-01-01 10:00:00 UTC' })],
  };
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
  const snapMain = () => zipSync({
    'json/chat_history.json': strToU8(JSON.stringify(snapChats)),
    'json/snap_history.json': strToU8(JSON.stringify({ zoe: [snap('zoe', 1, 'IMAGE', '')] })),
    'json/friends.json': strToU8(JSON.stringify({ Friends: [{ Username: 'lea_k', 'Display Name': 'Léa' }, { Username: 'tom', 'Display Name': 'Tom' }] })),
    'chat_media/2026-10-21_b~one.jpg': jpg,
    'chat_media/2026-10-21_b~other.jpg': jpg,
  });
  const snapPart2 = () => zipSync({ 'chat_media/2026-10-21_b~two.jpeg': jpg });
  const pick = (title: string) => ({ pickThread: async (l: any[]) => l.find((t) => t.title === title)!.id });

  await test('Snapchat export: conversations, order, names, media, missing files, events', async () => {
    let offered: any[] = [];
    const c = await loadChatFile({ name: 'mydata~1.zip', bytes: snapMain() }, { pickThread: async (l) => ((offered = l), l[0].id) });
    assert.deepEqual(offered.map((t) => t.title), ['Léa', 'Ski']);
    assert.equal(c.app, 'snapchat');
    assert.deepEqual(c.authors, ['Léa (lea_k)', 'marc_b']);
    assert.equal(c.me, 'marc_b');
    assert.deepEqual(c.messages.map((m) => m.text || m.attachment || (m.deleted ? 'deleted' : m.mediaOmitted ? 'missing' : '?')), [
      'Coucou', 'À demain 😀', '2026-10-21_b~one.jpg', 'missing', 'missing', '[STATUSCALLMISSEDAUDIO]', 'deleted',
    ]);
    assert.deepEqual(Object.keys(c.media), ['2026-10-21_b~one.jpg']);
    assert.equal(new Date(c.messages[0].time + new Date(Date.UTC(2026, 9, 21, 19, 20, 1)).getTimezoneOffset() * 60_000).toISOString(), '2026-10-21T19:20:01.000Z');
  });

  await test('Snapchat export in several parts, in any order', async () => {
    const c = await loadChatFiles([{ name: 'mydata~1-2.zip', bytes: snapPart2() }, { name: 'mydata~1.zip', bytes: snapMain() }], pick('Léa'));
    assert.deepEqual(Object.keys(c.media).sort(), ['2026-10-21_b~one.jpg', '2026-10-21_b~two.jpeg']);
  });

  await test('Snapchat: same file fingerprint, one payment per conversation', async () => {
    const a = await loadChatFile({ name: 'm.zip', bytes: snapMain() }, pick('Léa'));
    const b = await loadChatFile({ name: 'm.zip', bytes: snapMain() }, pick('Ski'));
    assert.equal(a.sha256, b.sha256);
    assert.notEqual(a.unlockId, b.unlockId);
    const lone = await loadChatFile({ name: 'chat_history.json', bytes: strToU8(JSON.stringify(snapChats)) }, pick('lea_k'));
    assert.equal(lone.sha256, a.sha256);
    assert.equal(lone.unlockId, a.unlockId);
    assert.equal(lone.messages.filter((m) => m.mediaOmitted).length, 3);
  });

  await test('Snapchat export without any saved chat', async () => {
    await assert.rejects(loadChatFile({ name: 'm.zip', bytes: zipSync({ 'json/chat_history.json': strToU8('{}') }) }), (e: any) => e.code === 'snap-empty');
  });

  await test('Snapchat export without the JSON chat history is named as such', async () => {
    for (const path of ['html/chat_history.html', 'json/snap_history.json']) {
      const bytes = zipSync({ 'index.html': strToU8('<html></html>'), [path]: strToU8('{}') });
      await assert.rejects(loadChatFile({ name: 'mydata.zip', bytes }), (e: any) => e.code === 'snap-no-json');
    }
  });

  await test('Titles from Android file names', () => {
    assert.equal(titleFromFileName('WhatsApp Chat with Ana.txt'), 'Ana');
    assert.equal(titleFromFileName('Chat de WhatsApp con Juan Pérez.txt'), 'Juan Pérez');
    assert.equal(titleFromFileName('WhatsApp Chat - Julien Martin.zip'), 'Julien Martin');
    assert.equal(titleFromFileName('Discussion WhatsApp avec Léa.txt'), 'Léa');
    assert.equal(titleFromFileName('Conversa do WhatsApp com Maria.txt'), 'Maria');
    assert.equal(titleFromFileName('_chat.txt'), null);
  });

  test('Arabic, Korean, Chinese and Japanese phones: digits, AM/PM markers, date styles', () => {
    const ar = parseChat(['[١٢/٠٣/٢٠٢٤، ٩:١٥:٠٢ ص] أحمد: مرحبا', '[١٢/٠٣/٢٠٢٤، ٩:١٦:٠٠ م] سارة: أهلا ٢٣'].join('\n'));
    assert.equal(ar.messages.length, 2);
    assert.equal(ar.messages[0].author, 'أحمد');
    assert.equal(new Date(ar.messages[0].time).toISOString(), '2024-03-12T09:15:02.000Z');
    assert.equal(new Date(ar.messages[1].time).toISOString(), '2024-03-12T21:16:00.000Z');
    assert.equal(ar.messages[1].text, 'أهلا ٢٣');
    const ko = parseChat(['2024. 3. 15. 오후 2:05 - 민수 : 안녕', '2024. 3. 15. 오전 12:10 - 민수 : 새벽'].join('\n'));
    assert.equal(ko.messages[0].author, '민수');
    assert.equal(new Date(ko.messages[0].time).toISOString(), '2024-03-15T14:05:00.000Z');
    assert.equal(new Date(ko.messages[1].time).toISOString(), '2024-03-15T00:10:00.000Z');
    const zh = parseChat(['2024/3/15 下午2:05 - 小明: 你好', '2024/3/15 上午9:00 - 小明: 早安'].join('\n'));
    assert.equal(zh.messages[0].author, '小明');
    assert.equal(new Date(zh.messages[0].time).toISOString(), '2024-03-15T14:05:00.000Z');
    assert.equal(zh.hour12, true);
    const ja = parseChat('2024/03/15 14:05 - 田中: こんにちは\n2024/03/15 14:06 - 田中: このメッセージは削除されました');
    assert.equal(ja.messages[1].deleted, true);
    const id = parseChat('15/03/24 09.15 - Budi: Halo\n15/03/24 09.16 - Budi: <Media tidak disertakan>');
    assert.equal(id.messages.length, 2);
    assert.equal(id.messages[1].mediaOmitted, true);
    const tr = parseChat('15.03.2024 09:15 - Ayşe: Merhaba\n15.03.2024 09:16 - Ayşe: Bu mesaj silindi');
    assert.equal(tr.messages[1].deleted, true);
    // Standard layouts still win over the exotic reader.
    assert.equal(parseChat('[15/03/2024, 14:05:23] Ana: Hola').messages[0].author, 'Ana');
  });

  test('Undecidable day/month order: padded 12-hour dates are day-first, the guess can be swapped', async () => {
    const { swapDayMonth } = await import('../lib/whatsapp/parse');
    const iso = (t: number) => new Date(t).toISOString().slice(0, 16);
    // India / Australia / UK on a 12-hour clock: "05/11/23, 9:05 pm" is 5 November.
    const india = parseChat('05/11/23, 9:05 pm - Ravi: hi\n06/11/23, 9:06 pm - Asha: ok');
    assert.equal(india.dateOrder, 'DMY');
    assert.equal(india.dateOrderGuessed, true);
    assert.equal(iso(india.messages[0].time), '2023-11-05T21:05');
    // US phones do not pad: "11/5/23, 9:05 PM" is 5 November too.
    const us = parseChat('11/5/23, 9:05 PM - Joe: hi\n11/6/23, 9:06 PM - Ann: ok');
    assert.equal(us.dateOrder, 'MDY');
    assert.equal(iso(us.messages[0].time), '2023-11-05T21:05');
    // The visitor can swap a wrong guess.
    const swapped = swapDayMonth(india);
    assert.equal(swapped.dateOrder, 'MDY');
    assert.equal(iso(swapped.messages[0].time), '2023-05-11T21:05');
    // A day above 12 settles it: nothing to ask.
    assert.equal(parseChat('13/11/23, 9:05 pm - Ravi: hi').dateOrderGuessed, false);
  });

  test('Thai Buddhist era and Vietnamese time-first iOS headers', () => {
    const iso = (t: number) => new Date(t).toISOString().slice(0, 16);
    const th = parseChat('[3/18/2565 BE, 14:56:01] Ana: hi\n[3/27/2565 BE, 21:41:35] Ben: ok');
    assert.equal(iso(th.messages[0].time), '2022-03-18T14:56');
    assert.equal(th.messages[1].author, 'Ben');
    const thAndroid = parseChat('24/12/2566 21:05 - Somchai: hi');
    assert.equal(iso(thAndroid.messages[0].time), '2023-12-24T21:05');
    const vi = parseChat('[14:56:01, 3/18/22] Ana: Xin chào\n[21:41:35, 3/27/22] Ben: ok');
    assert.equal(iso(vi.messages[1].time), '2022-03-27T21:41');
    assert.equal(vi.messages[0].text, 'Xin chào');
  });

  // Layouts from the tests of whatsapp-chat-parser (MIT, github.com/Pustur/whatsapp-chat-parser).
  test('Formats collected by whatsapp-chat-parser', () => {
    const iso = (t: number) => new Date(t).toISOString().slice(0, 16);
    const cases: [string, string][] = [
      ['3/6/18, 1:55 p.m. - a: m\n13/6/18, 1:55 p.m. - b: n', '2018-06-03T13:55'],
      ['[06.13.18 21:25:15] a: m\n[06.14.18 21:25:15] b: n', '2018-06-13T21:25'],
      ['[3/6/18 1:55:00 p. m.] a: m\n[13/6/18 1:55:00 p. m.] b: n', '2018-06-03T13:55'],
      ['\u200e[3/6/18 1:55:00 p. m.] a: m\n[13/6/18 1:55:00 p. m.] b: n', '2018-06-03T13:55'],
      ['[2018/06/13, 21:25:15] a: m', '2018-06-13T21:25'],
      ['3/6/2018 1:55 p. m. - a: m\n13/6/2018 1:55 p. m. - b: n', '2018-06-03T13:55'],
      ['03-06-2018, 01.55 PM - a: m\n04-06-2018, 01.55 PM - b: n', '2018-06-03T13:55'],
    ];
    for (const [raw, first] of cases) assert.equal(iso(parseChat(raw).messages[0].time), first, raw);
  });

  console.log(process.exitCode ? 'FAILED' : `All ${passed} parser tests passed`);
}

main();
