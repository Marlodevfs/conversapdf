/**
 * The sample page must show the fingerprint of the very file "try with a sample"
 * builds. Run: npm run test:sample
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { locales } from '../config/site';
import { sampleHash } from '../lib/sample-chat';
import { sampleChatFile } from '../lib/sample-file';

globalThis.fetch = (async () => new Response(readFileSync('public/sample/keys.jpg'))) as typeof fetch;

async function main() {
  const found: Record<string, string> = {};
  for (const l of locales) {
    const bytes = new Uint8Array(await (await sampleChatFile(l)).arrayBuffer());
    const hex = createHash('sha256').update(bytes).digest('hex');
    found[l] = `${hex.slice(0, 4)}…${hex.slice(-4)}`;
  }
  assert.deepEqual(sampleHash, found, `update sampleHash in lib/sample-chat.ts: ${JSON.stringify(found)}`);
  console.log(`  ok  the sample page shows the fingerprint of the sample file (${locales.length} languages)`);
}
main();
