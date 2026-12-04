/**
 * Renders sample PDFs for the three editions + the preview into scripts/output/.
 * Run: npm run test:pdf
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToFile } from '@react-pdf/renderer';
import { parseChat } from '../lib/whatsapp/parse';
import { ChatDocument, Edition } from '../lib/pdf/ChatDocument';
import { fontStackFor, hanHintFor, registerPdfFonts } from '../lib/pdf/fonts';
import { intlLocale, pdfStrings } from '../lib/i18n/pdf';
import { screenStrings } from '../lib/screens/i18n';
import { ScreenshotDocument, type ShotEdition } from '../lib/pdf/ScreenshotDocument';

/** Minimal PNG encoder so the test needs no image library. */
function makePng(width: number, height: number): string {
  const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc = (buf: Buffer) => {
    let c = 0xffffffff;
    for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type: string, data: Buffer) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const c = Buffer.alloc(4);
    c.writeUInt32BE(crc(td));
    return Buffer.concat([len, td, c]);
  };
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0;
    for (let x = 0; x < width; x++) {
      const o = y * (width * 3 + 1) + 1 + x * 3;
      raw[o] = 40 + Math.round((x / width) * 150);
      raw[o + 1] = 120 + Math.round((y / height) * 100);
      raw[o + 2] = 160;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  return `data:image/png;base64,${png.toString('base64')}`;
}

const lines: string[] = [
  '[12/03/2024, 09:15:02] Ana López: ‎Los mensajes y las llamadas están cifrados de extremo a extremo.',
  '[12/03/2024, 09:15:10] Ana López: Hola Juan, ¿te viene bien el viernes para firmar el contrato del piso?',
  '[12/03/2024, 09:16:40] Juan Martínez: Sí, perfecto 👍😊❤️. Te llamo luego\ny lo hablamos con calma.',
  '‎[13/03/2024, 18:20:11] Juan Martínez: ‎<adjunto: 00000007-PHOTO-2024-03-13-18-20-11.jpg>',
  '[13/03/2024, 18:21:00] Ana López: ‎imagen omitida',
  '[13/03/2024, 18:22:30] Juan Martínez: ‎Se eliminó este mensaje.',
  '‎[13/03/2024, 18:23:00] Ana López: ‎<adjunto: 00000009-AUDIO-2024-03-13-18-23-00.opus>',
];
for (let d = 14; d <= 28; d++) {
  for (let k = 0; k < 4; k++) {
    const who = k % 2 ? 'Juan Martínez' : 'Ana López';
    lines.push(
      `[${d}/03/2024, 1${k}:0${k}:00] ${who}: Mensaje de prueba número ${d}-${k}. ` +
        'Recuerda que la fianza son dos meses y que el portal tiene que estar arreglado antes de la entrega de llaves.'
    );
  }
}
const chat = parseChat(lines.join('\n'));
const outDir = path.join(__dirname, 'output');
fs.mkdirSync(outDir, { recursive: true });
registerPdfFonts(path.join(__dirname, '..', 'public'));

const images = { '00000007-PHOTO-2024-03-13-18-20-11.jpg': { src: makePng(600, 400), width: 600, height: 400 } };

async function render(edition: Edition, preview = false) {
  const file = path.join(outDir, `${edition}${preview ? '-preview' : ''}.pdf`);
  await renderToFile(
    <ChatDocument
      locale="es"
      edition={edition}
      title="Juan Martínez"
      authors={chat.authors}
      messages={chat.messages}
      me="Ana López"
      images={images}
      sha256="9f2c3e1d0a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d"
      sourceName="WhatsApp Chat - Juan Martínez.zip"
      sourceSize={2_345_678}
      generatedAt={Date.UTC(2026, 10, 21, 10, 0)}
      hasSeconds={chat.hasSeconds}
      preview={preview}
    />,
    file
  );
  const size = fs.statSync(file).size;
  assert.ok(size > 5000, `${file} looks empty`);
  console.log(`  ok  ${path.basename(file)} (${Math.round(size / 1024)} KB)`);
}

/** One chat with every extra alphabet: the PDF must pick the right fonts and draw no missing glyph. */
async function renderScripts() {
  const multi = parseChat(
    [
      '[12/03/2024, 09:15:10] أحمد: أنا بخير، مرحبا بالعالم، كيف حالك اليوم؟ الساعة 14:05 و hello',
      '[12/03/2024, 09:16:40] สมชาย: สวัสดีครับ ยินดีต้อนรับ 123',
      '[12/03/2024, 09:17:00] 田中: こんにちは、元気ですか？ 明日の会議は午後3時です。',
      '[12/03/2024, 09:18:00] 김민수: 안녕하세요, 내일 만나요! café 👍',
      '[12/03/2024, 09:19:00] 陳小明: 我們明天開會,謝謝你的幫忙。',
      '[12/03/2024, 09:20:00] 王小明: 我们明天开会，谢谢你们的帮助。',
    ].join('\n')
  );
  const texts = multi.messages.flatMap((m) => [m.text, m.author ?? '']);
  const stack = fontStackFor(texts, { assetBase: path.join(__dirname, '..', 'public') });
  assert.deepEqual(stack, ['Noto', 'NotoArabic', 'NotoThai', 'NotoJP', 'NotoSC', 'NotoKR']);
  const file = path.join(outDir, 'scripts.pdf');
  await renderToFile(
    <ChatDocument
      locale="en"
      edition="text"
      title="Scripts"
      authors={multi.authors}
      messages={multi.messages}
      me="田中"
      images={{}}
      sha256={'b'.repeat(64)}
      sourceName="scripts.txt"
      sourceSize={1000}
      generatedAt={Date.UTC(2026, 10, 21, 10, 0)}
      fonts={stack}
    />,
    file
  );
  const size = fs.statSync(file).size;
  assert.ok(size > 20000, `${file} looks empty`);
  console.log(`  ok  ${path.basename(file)} (${Math.round(size / 1024)} KB)`);
}

/** A Thai-language document: Thai interface strings, Gregorian dates, Thai chat text. */
async function renderThai() {
  const th = parseChat(
    [
      '[12/03/2024, 09:15:10] สมชาย: สวัสดีครับ วันนี้ว่างไหม ไปกินข้าวกัน',
      '[12/03/2024, 09:16:40] มานี: ได้ค่ะ เจอกันที่ร้านเดิมตอนเที่ยงนะคะ 🙏',
    ].join('\n')
  );
  const stack = fontStackFor(th.messages.flatMap((m) => [m.text, m.author ?? '']), { assetBase: path.join(__dirname, '..', 'public') });
  assert.deepEqual(stack, ['Noto', 'NotoThai']);
  const file = path.join(outDir, 'thai.pdf');
  await renderToFile(
    <ChatDocument locale="th" edition="proof" title="สมชาย" authors={th.authors} messages={th.messages} me="มานี" images={{}} sha256={'c'.repeat(64)} sourceName="[LINE] แชทกับ สมชาย.txt" sourceSize={1000} generatedAt={Date.UTC(2026, 10, 21, 10, 0)} fonts={stack} />,
    file
  );
  assert.ok(fs.statSync(file).size > 10000, `${file} looks empty`);
  console.log(`  ok  ${path.basename(file)}`);
}

const tall = { src: makePng(390, 844), width: 390, height: 844 };
const wide = { src: makePng(800, 450), width: 800, height: 450 };
const shots = [tall, tall, tall, wide, tall].map((img, i) => ({
  name: `Screenshot_2026-11-0${i + 1}-14-0${i}.png`,
  date: Date.UTC(2026, 10, i + 1, 14, i),
  size: 412_000 + i * 1000,
  sha256: `${i}`.repeat(64),
  img,
}));

async function renderShots(edition: ShotEdition, preview = false) {
  const file = path.join(outDir, `screenshots-${edition}${preview ? '-preview' : ''}.pdf`);
  await renderToFile(
    <ScreenshotDocument
      locale="fr"
      edition={edition}
      title="Messages avec le propriétaire"
      shots={preview ? shots.slice(0, 2) : shots}
      totalCount={shots.length}
      setSha256={'a'.repeat(64)}
      generatedAt={Date.UTC(2026, 11, 2, 10, 0)}
      preview={preview}
    />,
    file
  );
  const size = fs.statSync(file).size;
  assert.ok(size > 5000, `${file} looks empty`);
  console.log(`  ok  ${path.basename(file)} (${Math.round(size / 1024)} KB)`);
}

/** Screenshot PDFs in the languages added later: their labels need the right font stack (Arabic, Thai, CJK). */
async function renderShotsIn(locale: 'ja' | 'ko' | 'th' | 'zh-tw' | 'ar', title: string) {
  const t = screenStrings(locale);
  const p = pdfStrings(locale);
  const when = [new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: 'long', timeStyle: 'short' }), new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: 'medium', timeStyle: 'short' })].map((d) => d.format(Date.UTC(2026, 11, 2, 10, 0)));
  const own = [title, t.pdfTitle, t.capture(1, 2), t.captures, t.fileDate, t.fingerprint, t.setFingerprint, t.proofNote, t.annex, t.fileName, p.proofTitle, p.generatedOn, p.previewWatermark, p.previewEnd, p.page(1, 2), ...when];
  const fonts = fontStackFor(own, { assetBase: path.join(__dirname, '..', 'public'), han: hanHintFor(locale) });
  assert.ok(fonts.length > 1, `${locale}: expected an extra font, got ${fonts.join(',')}`);
  const file = path.join(outDir, `screenshots-${locale}.pdf`);
  await renderToFile(
    <ScreenshotDocument locale={locale} edition="proof" title={title} shots={shots} totalCount={shots.length} setSha256={'a'.repeat(64)} generatedAt={Date.UTC(2026, 11, 2, 10, 0)} fonts={fonts} />,
    file
  );
  assert.ok(fs.statSync(file).size > 10000, `${file} looks empty`);
  console.log(`  ok  ${path.basename(file)} (${fonts.slice(1).join(', ')})`);
}

(async () => {
  console.log('PDF rendering');
  await renderShots('text');
  await renderShots('proof');
  await renderShots('text', true);
  await renderShotsIn('ja', '大家さんとのやりとり');
  await renderShotsIn('ko', '집주인과의 대화');
  await renderShotsIn('th', 'ข้อความกับเจ้าของห้อง');
  await renderShotsIn('zh-tw', '和房東的訊息');
  await renderShotsIn('ar', 'رسائل مع المؤجّر');
  await render('text');
  await render('photos');
  await render('proof');
  await render('photos', true);
  await renderScripts();
  await renderThai();
  console.log('All PDFs rendered in scripts/output/');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
