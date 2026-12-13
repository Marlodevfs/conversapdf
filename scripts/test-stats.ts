/**
 * Word counting for languages written without spaces. Run: npm run test:stats
 */
import assert from 'node:assert/strict';
import { basicStats, computeStats, wordCount } from '../lib/whatsapp/stats';
import type { ChatMessage } from '../lib/whatsapp/parse';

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

const msg = (author: string, text: string, i: number) => ({ time: Date.UTC(2026, 0, 1, 9, i), author, text } as ChatMessage);

test('most used words leave out small words, links and single CJK characters', () => {
  const msgs = [
    msg('Ana', 'The deposit for the flat https://example.com/deposit', 0),
    msg('Ben', 'Deposit received, flat keys tomorrow', 1),
    msg('Ana', '我們明天去看房子，房子很好', 2),
    msg('Ben', '房子的押金已經付了', 3),
  ];
  const words = computeStats(msgs).topWords.map((w) => w.word);
  assert.equal(words[0], '房子'); // 3 times; 'deposit' twice once the link is left out
  assert.ok(words.includes('deposit'));
  assert.ok(words.includes('flat'));
  assert.ok(words.includes('房子'), words.join(','));
  assert.ok(!words.includes('the') && !words.includes('我們') && !words.some((w) => w.includes('example')));
});

test('basic stats match the full ones for the free totals', () => {
  const msgs = [msg('Ana', 'one two three', 0), msg('Ben', 'four five', 1440)];
  const b = basicStats(msgs);
  const f = computeStats(msgs);
  assert.deepEqual([b.messages, b.words, b.spanDays], [f.messages, f.words, f.spanDays]);
});

console.log(`\n${passed} passed`);
