/**
 * "/" language redirect (lib/root-redirect.ts).
 * Run: npm run test:root
 */
import assert from 'node:assert/strict';
import { handleRoot, matchLocale } from '../lib/root-redirect';

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.error(`  FAIL ${name}`);
    throw e;
  }
}

const root = (accept: string, search = '') =>
  handleRoot(new Request(`https://conversapdf.com/${search}`, { headers: { 'accept-language': accept } })).headers.get('location');

test('matchLocale maps browser tags to site locales', () => {
  assert.equal(matchLocale('ja-JP'), 'ja');
  assert.equal(matchLocale('zh-TW'), 'zh-tw');
  assert.equal(matchLocale('zh-Hant-HK'), 'zh-tw');
  assert.equal(matchLocale('zh-CN'), null);
  assert.equal(matchLocale('pt-BR'), 'pt');
  assert.equal(matchLocale('xx'), null);
});

test('root redirect honours quality values and every published language', () => {
  assert.ok(root('ko-KR,ko;q=0.9,en;q=0.8')!.endsWith('/ko'));
  assert.ok(root('zh-TW,zh;q=0.9')!.endsWith('/zh-tw'));
  assert.ok(root('fr;q=0.5, tr;q=0.9')!.endsWith('/tr'));
  assert.ok(root('ar')!.endsWith('/ar'));
  assert.ok(root('zh-CN')!.endsWith('/en'));
  assert.ok(root('')!.endsWith('/en'));
});

test('root redirect keeps the query string (Polar success URL ?checkout_id=)', () => {
  assert.equal(root('fr', '?checkout_id=abc'), 'https://conversapdf.com/fr?checkout_id=abc');
});

console.log(`\n${passed} passed`);
