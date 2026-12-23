import { siteConfig, type Locale } from '@/config/site';
import { intlLocale } from '@/lib/i18n/intl';

/**
 * One price unlocks every version of a PDF (text, photos, evidence). It must match the
 * price of the Polar product (Products > edit > Currencies). Languages not listed here
 * show the euro price from siteConfig. Polar picks the checkout currency from the
 * buyer's location, not from the page language, so a Japanese-speaking visitor abroad
 * may still pay in euros.
 */
const local: Partial<Record<Locale, { currency: string; amount: number }>> = {
  ja: { currency: 'JPY', amount: 800 },
  ko: { currency: 'KRW', amount: 7000 },
  th: { currency: 'THB', amount: 190 },
  'zh-tw': { currency: 'TWD', amount: 160 },
  id: { currency: 'IDR', amount: 80000 },
};

export function priceFor(locale: Locale): { amount: number; currency: string } {
  return local[locale] ?? { amount: siteConfig.price.amount, currency: siteConfig.price.currency };
}

/** "€4.99", "¥800", "₩7,000" ... in the page's language. */
export function formatPrice(locale: Locale): string {
  const { amount, currency } = priceFor(locale);
  // zh-TW writes TWD as a bare "$", which reads as US dollars to anyone else.
  if (currency === 'TWD') return `NT$${amount.toLocaleString('en')}`;
  return new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency, maximumFractionDigits: amount % 1 ? 2 : 0, minimumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
}

/** Decimal string for structured data (JSON-LD Offer.price). */
export const priceValue = (locale: Locale) => {
  const { amount, currency } = priceFor(locale);
  return { price: amount % 1 ? amount.toFixed(2) : String(amount), priceCurrency: currency };
};

/**
 * The lower regional price applies on this device (browser only; always false during the
 * static build). See siteConfig.regional.
 */
export function regionalPriceApplies(): boolean {
  const r = siteConfig.regional;
  if (!r.checkoutUrl || typeof Intl === 'undefined' || typeof window === 'undefined') return false;
  try {
    return (r.timeZones as readonly string[]).includes(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}

/** The regional price, written in the page's language ("US$0.99", "₹99"...). */
export function formatRegionalPrice(locale: Locale): string {
  const r = siteConfig.regional;
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {}
  const { amount, currency } = r.local[zone] ?? r;
  const digits = amount % 1 ? 2 : 0;
  return new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(amount);
}
