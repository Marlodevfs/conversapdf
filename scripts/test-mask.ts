/** Phone numbers hidden in the PDF. Run: npm run test:mask */
import assert from 'node:assert/strict';
import { maskChat, maskPhones } from '../lib/pdf/mask-phones';

const hidden: [string, string][] = [
  ['Appelle le 06 12 34 56 78 ce soir', 'Appelle le •• •• •• •• 78 ce soir'],
  ['+33 6 12 34 56 78', '+•• • •• •• •• 78'],
  ['\u202a+33\u00a06\u00a012\u00a034\u00a056\u00a078\u202c', '\u202a+••\u00a0•\u00a0••\u00a0••\u00a0••\u00a078\u202c'],
  ['call (555) 123-4567', 'call (•••) •••-••67'],
  ['555-123-4567', '•••-•••-••67'],
  ['0171 2345678.', '•••• •••••78.'],
  ['612345678', '•••••••78'],
  ['98765 43210', '••••• •••10'],
  ['https://wa.me/33612345678', 'https://wa.me/•••••••••78'],
  ['٠١٢٣٤٥٦٧٨٩٠', '•••••••••٩٠'],
  ['01.02.2024 06 12 34 56 78', '01.02.2024 •• •• •• •• 78'],
  ['06 12 34 56 78\n07 98 76 54 32', '•• •• •• •• 78\n•• •• •• •• 32'],
];
for (const [text, want] of hidden) assert.equal(maskPhones(text), want, text);

const kept = ['01/02/2024', '01.02.2024', '01-02-2024', '2024-03-13 18:20', '2024-03-13 18h20', '13-03-2024 09:15:02', '1 250,00 €', '1 250 000 €', 'commande 4521', 'à 18:30', '75011 Paris', 'IMG-20240313-WA0007'];
for (const text of kept) assert.equal(maskPhones(text), text, text);

const chat = {
  title: '+33 6 12 34 56 78',
  authors: ['+33 6 12 34 56 78', '+33 7 99 99 99 78', 'Ana'],
  me: '+33 7 99 99 99 78',
  sourceName: 'WhatsApp Chat - +33 6 12 34 56 78.zip',
  messages: [
    { time: 0, author: '+33 6 12 34 56 78', text: 'Hi', attachment: '0612345678.jpg' },
    { time: 1, author: '+33 7 99 99 99 78', text: '', attachment: '+33 6 12 34 56 78.vcf' },
    { time: 2, author: null, text: '+33 6 12 34 56 78 joined' },
  ] as any[],
};
const before = JSON.stringify(chat);
const out = maskChat(chat);
assert.equal(JSON.stringify(chat), before, 'the loaded chat is not changed');
assert.equal(new Set(out.authors).size, 3, 'senders stay apart');
assert.equal(out.me, out.authors[1]);
assert.equal(out.messages[1].author, out.authors[1]);
assert.equal(out.messages[0].attachment, '0612345678.jpg', 'photos keep the name they are looked up by');
const drawn = JSON.stringify({ ...out, messages: out.messages.map((m: any) => ({ ...m, attachment: /jpg$/.test(m.attachment ?? '') ? '' : m.attachment })) });
assert.ok(!/12 34 56|99 99 99/.test(drawn), 'no number left');
console.log(`Phone numbers: ${hidden.length} hidden, ${kept.length} left alone, senders kept apart`);
