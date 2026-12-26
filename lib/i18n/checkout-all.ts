import type { Locale } from '@/config/site';
import * as c from './checkout';

/** Every language at once: server pages and tests only (the browser gets its own through components/strings). */
export const checkoutStrings: Record<Locale, c.CheckoutStrings> = {
  es: c.checkoutEs,
  pt: c.checkoutPt,
  it: c.checkoutIt,
  fr: c.checkoutFr,
  de: c.checkoutDe,
  en: c.checkoutEn,
  ja: c.checkoutJa,
  ko: c.checkoutKo,
  th: c.checkoutTh,
  "zh-tw": c.checkoutZhTw,
  ar: c.checkoutAr,
  id: c.checkoutId,
  tr: c.checkoutTr,
};
