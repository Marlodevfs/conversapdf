/** Search, jump to a date and file kinds of the chat viewer. Run: npm run test:viewer */
import assert from 'node:assert/strict';
import { guidesFor } from '../lib/guides';
import { viewerStrings } from '../lib/i18n/viewer';
import { indexOfDay, mediaType, searchMessages } from '../lib/viewer';
import { locales } from '../config/site';

const at = (d: number, text: string, attachment?: string) => ({ time: Date.UTC(2026, 8, d, 10), author: 'Ana', text, attachment });
const chat = [at(1, 'Résumé envoyé'), at(3, 'OK'), at(3, '', 'IMG-01.jpg'), at(9, 'le resume est là')];
assert.deepEqual(searchMessages(chat, 'resume'), [0, 3]);
assert.deepEqual(searchMessages(chat, 'img-01'), [2]);
assert.deepEqual(searchMessages(chat, '  '), []);
assert.equal(indexOfDay(chat, '2026-09-02'), 1);
assert.equal(indexOfDay(chat, '2026-09-03'), 1);
assert.equal(indexOfDay(chat, '2027-01-01'), 3);
assert.equal(mediaType('PTT-01.opus')?.kind, 'audio');
assert.equal(mediaType('photo.JPG')?.kind, 'image');
assert.equal(mediaType('contract.pdf'), null);
assert.equal(mediaType('drawing.svg'), null);
for (const l of locales) for (const g of guidesFor(l)) if (g.tool === 'viewer') assert.ok(viewerStrings[l], `viewer strings for ${l}`);
console.log('viewer ok');
