/**
 * The LINE and KakaoTalk guides follow the same steps, but each must say something of its own:
 * two near-identical pages give Google a reason to keep neither. Run: npm run test:guides
 */
import assert from 'node:assert/strict';
import type { Locale } from '../config/site';
import { guideByKey, type Guide } from '../lib/guides';

const words = (g: Guide) =>
  [g.intro, ...g.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.steps ?? []), ...(s.bullets ?? [])]), ...g.faqs.flatMap((f) => [f.q, f.a])]
    .join(' ')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
const shingles = (w: string[]) => new Set(w.slice(3).map((_, i) => w.slice(i, i + 4).join(' ')));

let failures = 0;
for (const l of ['en', 'fr'] as Locale[]) {
  const [a, b] = [guideByKey(l, 'line'), guideByKey(l, 'kakao')];
  assert.ok(a && b, `${l}: both guides exist`);
  const [x, y] = [shingles(words(a)), shingles(words(b))];
  const shared = [...x].filter((s) => y.has(s)).length / Math.min(x.size, y.size);
  console.log(`${l}: LINE and KakaoTalk guides share ${Math.round(shared * 100)} % of their wording`);
  if (shared > 0.25) failures++;
}
if (failures) { console.error('too alike (limit 25 %)'); process.exit(1); }
console.log('guides ok');
