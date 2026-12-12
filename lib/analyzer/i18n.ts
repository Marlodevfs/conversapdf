import type { Locale } from '@/config/site';
import { analyzerJa } from '@/lib/tools/ja';
import { analyzerKo } from '@/lib/tools/ko';
import { analyzerTh } from '@/lib/tools/th';
import { analyzerZhTw } from '@/lib/tools/zhtw';
import { analyzerAr } from '@/lib/tools/ar';
import { analyzerId } from '@/lib/tools/id';
import { analyzerTr } from '@/lib/tools/tr';
import { analyzerEs as es, analyzerPt as pt, analyzerIt as it, analyzerFr as fr, analyzerDe as de, analyzerEn as en, type AnalyzerStrings } from './strings';

export * from './strings';

const all: Partial<Record<Locale, AnalyzerStrings>> = {
  es, pt, it, fr, de, en,
  ja: analyzerJa, ko: analyzerKo, th: analyzerTh, 'zh-tw': analyzerZhTw, ar: analyzerAr, id: analyzerId, tr: analyzerTr,
};
/** Only call for a language that has the analyzer (see hasFeature). */
export const analyzer = (l: Locale): AnalyzerStrings => {
  const a = all[l];
  if (!a) throw new Error(`No analyzer in "${l}"`);
  return a;
};
