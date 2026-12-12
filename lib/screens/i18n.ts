import type { Locale } from '@/config/site';
import { freeJa } from '@/lib/i18n/ja';
import { freeKo } from '@/lib/i18n/ko';
import { freeTh } from '@/lib/i18n/th';
import { freeZhTw } from '@/lib/i18n/zhtw';
import { freeAr } from '@/lib/i18n/ar';
import { freeId } from '@/lib/i18n/id';
import { freeTr } from '@/lib/i18n/tr';
import { screensJa } from '@/lib/tools/ja';
import { screensKo } from '@/lib/tools/ko';
import { screensTh } from '@/lib/tools/th';
import { screensZhTw } from '@/lib/tools/zhtw';
import { screensAr } from '@/lib/tools/ar';
import { screensId } from '@/lib/tools/id';
import { screensTr } from '@/lib/tools/tr';
import { screensEs as es, screensPt as pt, screensIt as it, screensFr as fr, screensDe as de, screensEn as en, freeEs, freePt, freeIt, freeFr, freeDe, freeEn, type FreeStrings, type ScreenStrings } from './strings';

export * from './strings';

const free: Record<Locale, FreeStrings> = {
  ja: freeJa,
  ko: freeKo,
  th: freeTh,
  'zh-tw': freeZhTw,
  ar: freeAr,
  id: freeId,
  tr: freeTr,
  es: freeEs,
  pt: freePt,
  it: freeIt,
  fr: freeFr,
  de: freeDe,
  en: freeEn,
};

const screens: Partial<Record<Locale, ScreenStrings>> = {
  es, pt, it, fr, de, en,
  ja: screensJa, ko: screensKo, th: screensTh, 'zh-tw': screensZhTw, ar: screensAr, id: screensId, tr: screensTr,
};

/** Only call for a language that has the screenshots tool (see hasFeature). */
export const screenStrings = (locale: Locale): ScreenStrings => {
  const s = screens[locale];
  if (!s) throw new Error(`No screenshots tool in "${locale}"`);
  return s;
};
export const freeStrings = (locale: Locale) => free[locale];
