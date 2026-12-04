/**
 * Word counting for languages written without spaces. Run: npm run test:stats
 */
import assert from 'node:assert/strict';
import { wordCount } from '../lib/whatsapp/stats';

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

test('spaced languages count words as before', () => {
  assert.equal(wordCount('Hello there, how are you?'), 5);
  assert.equal(wordCount("Don't worry — see you at 10"), 6);
  assert.equal(wordCount('안녕하세요 오늘 만날까요'), 3);
});

test('Japanese, Chinese and Thai are segmented instead of counted as one word', () => {
  assert.ok(wordCount('今日は天気がいいので散歩に行きましょう') >= 5);
  assert.ok(wordCount('我們明天一起去吃晚餐好嗎') >= 4);
  assert.ok(wordCount('สวัสดีครับ วันนี้ว่างไหม ไปกินข้าวกัน') >= 5);
});

test('emoji and punctuation alone are not words', () => {
  assert.equal(wordCount('🙏🙏 !!!'), 0);
});

console.log(`\n${passed} passed`);
