/**
 * Which fonts a chat needs, decided from its text. Run: npm run test:fonts
 */
import assert from 'node:assert/strict';
import { detectScripts, isRtlText, shapeArabic } from '../lib/pdf/scripts';

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (e) {
    console.error(`  FAIL ${name}\n`, e);
    process.exitCode = 1;
  }
}

test('Latin, Cyrillic, Greek and emoji need no extra font', () => {
  assert.deepEqual(detectScripts(['Hola, ¿qué tal? ça va', 'Привет', 'Γειά σου', '👍😊']), []);
});
test('Arabic and Thai get their own font', () => {
  assert.deepEqual(detectScripts(['مرحبا']), ['arabic']);
  assert.deepEqual(detectScripts(['สวัสดี']), ['thai']);
  assert.deepEqual(detectScripts(['abc', 'مرحبا', 'สวัสดี']), ['arabic', 'thai']);
});
test('kana means Japanese, even with kanji', () => {
  assert.deepEqual(detectScripts(['こんにちは']), ['jp']);
  assert.deepEqual(detectScripts(['明日の会議は午後3時です']), ['jp']);
  assert.deepEqual(detectScripts(['カタカナ']), ['jp']);
});
test('hangul means Korean', () => {
  assert.deepEqual(detectScripts(['안녕하세요']), ['kr']);
  assert.deepEqual(detectScripts(['안녕 學校']), ['kr']);
});
test('Han characters alone: spelling or page language decides', () => {
  assert.deepEqual(detectScripts(['我们明天开会，谢谢你们']), ['sc']);
  assert.deepEqual(detectScripts(['我們明天開會，謝謝你們']), ['tc']);
  assert.deepEqual(detectScripts(['你好'], 'tc'), ['tc']);
  assert.deepEqual(detectScripts(['你好'], 'jp'), ['jp']);
  assert.deepEqual(detectScripts(['你好']), ['sc']);
});
test('Chinese inside a Japanese chat also gets the Chinese font; Japanese kanji alone do not', () => {
  assert.deepEqual(detectScripts(['こんにちは', '我们明天开会']), ['jp', 'sc']);
  assert.deepEqual(detectScripts(['国会で学ぶ 来週の会議']), ['jp']);
});
test('CJK punctuation alone does not trigger a CJK font', () => {
  assert.deepEqual(detectScripts(['（）、。！？']), []);
});
test('mixed scripts keep a stable order', () => {
  assert.deepEqual(detectScripts(['こんにちは', '안녕', 'مرحبا']), ['arabic', 'jp', 'kr']);
});
test('right-to-left paragraphs', () => {
  assert.equal(isRtlText('مرحبا hello'), true);
  assert.equal(isRtlText('123 ... مرحبا'), true);
  assert.equal(isRtlText('hello مرحبا'), false);
  assert.equal(isRtlText('שלום'), true);
  assert.equal(isRtlText(''), false);
});
test('Arabic shaping workaround: letter mark before hamza letters, nothing else touched', () => {
  assert.equal(shapeArabic('أحمد'), '\u061Cأحمد');
  assert.equal(shapeArabic('مأمون'), 'م\u061Cأمون');
  assert.equal(shapeArabic('آمنة إبراهيم'), '\u061Cآمنة \u061Cإبراهيم');
  assert.equal(shapeArabic('محمد hello 123'), 'محمد hello 123');
  assert.equal(shapeArabic('Ça va é'), 'Ça va é');
});

console.log(`\n${passed} passed`);
