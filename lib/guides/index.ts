import type { Locale } from '@/config/site';
import { chromeDe, guidesDe } from './de';
import { chromeEn, guidesEn } from './en';
import { chromeEs, guidesEs } from './es';
import { chromeFr, guidesFr } from './fr';
import { chromeJa, guidesJa } from './ja';
import { chromeKo, guidesKo } from './ko';
import { chromeTh, guidesTh } from './th';
import { chromeZhTw, guidesZhTw } from './zhtw';
import { chromeAr, guidesAr } from './ar';
import { chromeId, guidesId } from './id';
import { chromeTr, guidesTr } from './tr';
import { chromeIt, guidesIt } from './it';
import { chromePt, guidesPt } from './pt';
import type { Guide, GuideChrome, GuideKey } from './types';
import { extraGuides } from './extra';

export * from './types';

const base: Partial<Record<Locale, Guide[]>> = { es: guidesEs, pt: guidesPt, it: guidesIt, fr: guidesFr, de: guidesDe, en: guidesEn, ja: guidesJa, ko: guidesKo, th: guidesTh, 'zh-tw': guidesZhTw, ar: guidesAr, id: guidesId, tr: guidesTr };
const all = Object.fromEntries(Object.entries(base).map(([l, g]) => [l, [...g!, ...(extraGuides[l as Locale] ?? [])]])) as Partial<Record<Locale, Guide[]>>;
const chromes: Partial<Record<Locale, GuideChrome>> = { es: chromeEs, pt: chromePt, it: chromeIt, fr: chromeFr, de: chromeDe, en: chromeEn, ja: chromeJa, ko: chromeKo, th: chromeTh, 'zh-tw': chromeZhTw, ar: chromeAr, id: chromeId, tr: chromeTr };

/** Guides of a language: none for a language that has no guides yet. */
export const guidesFor = (locale: Locale): Guide[] => all[locale] ?? [];
/** Titles and labels shared by the guide pages. Only call for a language that has guides. */
export const guideChrome = (locale: Locale): GuideChrome => {
  const c = chromes[locale];
  if (!c) throw new Error(`No guides in "${locale}"`);
  return c;
};
export const guideBySlug = (locale: Locale, slug: string) => guidesFor(locale).find((g) => g.slug === slug);
/** The guide with this key in that language, or undefined when it has not been written there. */
export const guideByKey = (locale: Locale, key: GuideKey) => guidesFor(locale).find((g) => g.key === key);
