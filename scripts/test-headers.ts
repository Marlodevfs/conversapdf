/**
 * public/_headers (static pages) and functions/_middleware.ts (API) must send the
 * same security headers: both come from lib/security-headers.ts.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { securityHeaders } from '../lib/security-headers';
import { onRequest } from '../functions/_middleware';

const file = readFileSync(require('node:path').join(__dirname, '../public/_headers'), 'utf8');
const block = file.split(/\n\s*\n/)[0].split('\n');
assert.equal(block[0].trim(), '/*', 'first rule of _headers is /*');
const rules: Record<string, string> = {};
for (const line of block.slice(1)) {
  const l = line.trim();
  if (l.startsWith('!')) continue;
  const i = l.indexOf(':');
  rules[l.slice(0, i)] = l.slice(i + 1).trim();
}
assert.ok(block.some((l) => l.trim() === '! Access-Control-Allow-Origin'), '_headers drops Access-Control-Allow-Origin');
assert.deepEqual(rules, securityHeaders, '_headers /* matches lib/security-headers.ts');

// Share images stay out of Google's index (they filled "Crawled, not indexed"); previews still work.
assert.match(file, /\/\*\/opengraph-image\n(?:  .*\n)*  X-Robots-Tag: noindex\n/, 'share images are noindex');

const csp = securityHeaders['Content-Security-Policy'];
for (const d of ["default-src 'self'", "frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", 'frame-src https://polar.sh', 'https://gc.zgo.at', 'https://conversapdf.goatcounter.com', "worker-src 'self' blob:"]) {
  assert.ok(csp.includes(d), `CSP has ${d}`);
}

(async () => {
  const upstream = new Response('{"payments":true}', { headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } });
  const res = await onRequest({ next: async () => upstream });
  for (const [k, v] of Object.entries(securityHeaders)) assert.equal(res.headers.get(k), v, `middleware sets ${k}`);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), null, 'middleware drops Access-Control-Allow-Origin');
  assert.equal(res.headers.get('Content-Type'), 'application/json');
  assert.equal(await res.text(), '{"payments":true}');
  console.log('headers ok');
})();
