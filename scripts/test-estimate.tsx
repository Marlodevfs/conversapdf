/**
 * Checks lib/pdf/estimate.ts against real renders of chats of several sizes.
 * Run: npm run test:estimate
 */
import assert from 'node:assert/strict';
import path from 'node:path';
import React from 'react';
import { renderToBuffer } from '@react-pdf/renderer';
import { parseChat } from '../lib/whatsapp/parse';
import { ChatDocument } from '../lib/pdf/ChatDocument';
import { registerPdfFonts } from '../lib/pdf/fonts';
import { estimatePages } from '../lib/pdf/estimate';

registerPdfFonts(path.join(__dirname, '..', 'public'));

const words = 'deposit flat keys landlord inventory photos tomorrow agreed transfer receipt please thanks evening'.split(' ');
function chat(n: number, seed: number) {
  let x = seed;
  const rnd = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
  const lines: string[] = [];
  let t = Date.UTC(2026, 0, 1, 8);
  for (let i = 0; i < n; i++) {
    t += Math.floor(rnd() * 6 * 3600 * 1000);
    const d = new Date(t);
    const p = (v: number) => String(v).padStart(2, '0');
    const len = rnd() < 0.15 ? 40 + Math.floor(rnd() * 60) : 2 + Math.floor(rnd() * 14);
    const text = Array.from({ length: len }, () => words[Math.floor(rnd() * words.length)]).join(' ');
    lines.push(`[${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:00] ${i % 3 ? 'Marie' : 'Julien'}: ${text}`);
  }
  return parseChat(lines.join('\n'));
}

(async () => {
  for (const [n, seed] of [[30, 1], [120, 2], [400, 3], [1500, 4]] as const) {
    const c = chat(n, seed);
    const buf = await renderToBuffer(
      <ChatDocument locale="en" edition="text" title="Test" authors={c.authors} messages={c.messages} me={null} images={{}} sha256={'a'.repeat(64)} sourceName="x.txt" sourceSize={1} generatedAt={0} />
    );
    const real = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    const est = estimatePages(c.messages);
    console.log(`  ${n} messages: ${real} pages, estimated ${est}`);
    assert.ok(Math.abs(est - real) <= Math.max(1, Math.ceil(real * 0.05)), `estimate ${est} too far from ${real}`);
  }
  console.log('estimate ok');
})();
