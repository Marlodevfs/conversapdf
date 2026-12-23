/** Every guide has its short answer, and each one stays short enough to quote. */
import { locales } from '@/config/site';
import { guidesFor } from '@/lib/guides';
import { guideAnswer } from '@/lib/guides/answers';

let failures = 0;
let count = 0;
for (const l of locales) {
  for (const g of guidesFor(l)) {
    count++;
    const a = guideAnswer(l, g.key);
    if (!a) { console.error(`missing answer: ${l} ${g.key}`); failures++; continue; }
    if (a.length < 120 || a.length > 480) { console.error(`answer length ${a.length}: ${l} ${g.key}`); failures++; }
  }
}
if (failures) { console.error(`${failures} problem(s)`); process.exit(1); }
console.log(`answers ok: ${count} guides`);
