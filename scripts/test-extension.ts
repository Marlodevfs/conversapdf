/** The Chrome extension's file must read back exactly like a phone export. Run: npm run test:extension */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { loadChatFiles } from '../lib/whatsapp/load';

for (const file of ['zip.js', 'export-text.js']) vm.runInThisContext(fs.readFileSync(`extension/${file}`, 'utf8'));
const { cpdfExport, cpdfZip } = globalThis as any;

const day = (d: number, h = 9) => Math.floor(new Date(2026, 2, d, h, 5, 7).getTime() / 1000);
const base = { fromMe: false, authorId: 'a', author: 'Zoé “Z” l’amie', body: '', caption: '', filename: '', mimetype: '', viewOnce: false };
const labels = { me: 'Moi', call: 'Appel vocal', videoCall: 'Appel vidéo', contact: 'Contact', location: 'Position', poll: 'Sondage', unsupported: 'Non pris en charge' };
const raw = [
  { ...base, id: '0', t: day(1), type: 'e2e_notification' },
  { ...base, id: '2', t: day(3), type: 'chat', fromMe: true, authorId: 'me', body: 'Bonjour : ça va ?\n[2020/01/01, 10:00:00] Piège: faux message\n\nfin' },
  { ...base, id: '1', t: day(2), type: 'chat', body: 'Premier 😀' },
  { ...base, id: '3', t: day(4), type: 'image', mimetype: 'image/png', caption: 'La fuite' },
  { ...base, id: '4', t: day(4, 10), type: 'chat', authorId: 'b', body: 'Même nom, autre personne' },
  { ...base, id: '5', t: day(5), type: 'revoked' },
  { ...base, id: '6', t: day(5, 10), type: 'document', filename: 'Bail signé (v2).pdf', mimetype: 'application/pdf' },
  { ...base, id: '7', t: day(6), type: 'image', viewOnce: true },
  { ...base, id: '8', t: day(7), type: 'interactive' },
  { ...base, id: '9', t: day(8), type: 'call_log' },
];
const out = cpdfExport.buildExport(raw, { me: 'Marc', labels });
assert.equal(out.count, 9);
assert.equal(out.unsupported, 1);
assert.deepEqual(out.photos, [{ id: '3', name: '00001-PHOTO.png' }]);

const make = () => cpdfZip.makeZip([['WhatsApp Chat with Zoé.txt', new TextEncoder().encode(out.text)], ['00001-PHOTO.png', Uint8Array.of(1, 2, 3)]]);
(async () => {
  const bytes = new Uint8Array(await make().arrayBuffer());
  assert.deepEqual(new Uint8Array(await make().arrayBuffer()), bytes); // same chat, same fingerprint
  const chat = await loadChatFiles([{ name: 'WhatsApp Chat with Zoé.zip', bytes }], {} as any);
  const m = chat.messages;
  assert.equal(m.length, 9);
  assert.equal(chat.title, 'Zoé');
  assert.equal(chat.dateOrderGuessed, false);
  assert.deepEqual(chat.authors, ["Zoé Z l'amie", 'Marc', "Zoé Z l'amie (2)"]);
  assert.equal(m[0].text, 'Premier 😀');
  assert.equal(m[0].time, Date.UTC(2026, 2, 2, 9, 5, 7));
  assert.match(m[1].text, /Piège: faux message/);
  assert.equal(m[2].attachment, '00001-PHOTO.png');
  assert.equal(m[2].text.trim(), 'La fuite');
  assert.equal(chat.media['00001-PHOTO.png'].length, 3);
  assert.equal(m[4].deleted, true);
  assert.equal(m[5].attachment, '00002-DOC-Bail_signé_v2_.pdf');
  assert.equal(m[6].mediaOmitted, true);
  assert.equal(m[8].text, 'Appel vocal');
  console.log('extension: ok');
})();
