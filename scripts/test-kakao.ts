/** KakaoTalk parser on synthetic fixtures (no real export was available). */
import assert from 'node:assert/strict';
import { looksLikeKakao, parseKakao } from '../lib/kakao/parse';
import { looksLikeLine } from '../lib/line/parse';

const t = (ms: number) => new Date(ms).toISOString().slice(0, 16);

const mobile = [
  '민수님과 카카오톡 대화', '저장한 날짜 : 2024-03-12 10:00:00', '', '--------------- 2024년 3월 12일 화요일 ---------------',
  '[민수] [오후 3:10] 안녕', '[Ken] [오전 12:05] 첫 줄', '둘째 줄', '[Ken] [오전 9:00] 사진', '[민수] [오전 9:01] 삭제된 메시지입니다.',
  '--------------- 2024년 3월 13일 수요일 ---------------', '[민수] [오후 12:30] 점심',
].join('\n');
assert.ok(looksLikeKakao(mobile));
assert.ok(!looksLikeLine(mobile));
const a = parseKakao(mobile);
assert.equal(a.title, '민수');
assert.equal(a.messages.length, 5);
assert.equal(t(a.messages[0].time), '2024-03-12T15:10');
assert.equal(t(a.messages[1].time), '2024-03-12T00:05');
assert.equal(a.messages[1].text, '첫 줄\n둘째 줄');
assert.equal(a.messages[2].mediaOmitted, true);
assert.equal(a.messages[3].deleted, true);
assert.equal(t(a.messages[4].time), '2024-03-13T12:30');
assert.deepEqual(a.authors, ['민수', 'Ken']);
assert.equal(a.hour12, true);

const pc = ['카카오톡 대화 - 민수', '2024. 3. 12. 오후 3:10, 민수 : 안녕', '2024. 3. 12. 오후 3:11, Ken : 이어서', '다음 줄', '2024. 3. 12. 오후 3:12: 민수님이 들어왔습니다.'].join('\n');
assert.ok(looksLikeKakao(pc));
const b = parseKakao(pc);
assert.equal(b.title, '민수');
assert.equal(b.messages[1].text, '이어서\n다음 줄');
assert.equal(b.messages[2].author, null);
assert.equal(t(b.messages[0].time), '2024-03-12T15:10');

const csv = ['Date,User,Message', '"2024-03-12 15:10:00","민수","안녕, ""친구"""', '"2024-03-12 15:11:30","Ken","두 줄', '입니다"'].join('\n');
assert.ok(looksLikeKakao(csv));
const c = parseKakao(csv);
assert.equal(c.messages.length, 2);
assert.equal(c.messages[0].text, '안녕, "친구"');
assert.equal(c.messages[1].text, '두 줄\n입니다');
assert.equal(c.hasSeconds, true);

assert.ok(!looksLikeKakao('[12/03/2024, 09:15:10] Ana: Hola\n[12/03/2024, 09:16:10] Juan: Hola'));
assert.throws(() => parseKakao('Date,User,Message\n'), /not-whatsapp|ChatParseError/);
console.log('KakaoTalk parser: 3 formats ok');
