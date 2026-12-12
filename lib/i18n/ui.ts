import type { Locale } from '@/config/site';
import { uiJa } from './ja';
import { uiKo } from './ko';
import { uiTh } from './th';
import { uiZhTw } from './zhtw';
import { uiAr } from './ar';
import { uiId } from './id';
import { uiTr } from './tr';
import { uiEs as es, uiPt as pt, uiIt as it, uiFr as fr, uiDe as de, uiEn as en, type UiStrings } from './ui-strings';

export * from './ui-strings';

const all: Record<Locale, UiStrings> = { es, pt, it, fr, de, en, ja: uiJa, ko: uiKo, th: uiTh, 'zh-tw': uiZhTw, ar: uiAr, id: uiId, tr: uiTr };

export function ui(locale: Locale): UiStrings {
  return all[locale];
}
