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

/** Written after the price while Polar adds the taxes on top of it (siteConfig.tax). */
const plusTax: Record<Locale, string> = {
  es: ' + impuestos',
  pt: ' + impostos',
  it: ' + tasse',
  fr: '\u00a0+\u00a0taxes',
  de: ' + Steuern',
  en: ' + tax',
  ja: '（税別）',
  ko: ' (세금 별도)',
  th: ' + ภาษี',
  'zh-tw': '（未稅）',
  ar: ' + الضرائب',
  id: ' + pajak',
  tr: ' + vergi',
};
export const taxSuffix = (locale: Locale): string => (siteConfig.tax.mode === 'added' ? plusTax[locale] : '');

/** The total a buyer in France sees in Polar's window, for the pages priced in euros. */
export const taxExampleTotal = (locale: Locale): string =>
  new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency: 'EUR' }).format(siteConfig.tax.exampleTotal);

/** Decimal string for structured data (JSON-LD Offer.price). */
export const priceValue = (locale: Locale) => {
  const { amount, currency } = priceFor(locale);
  const price = amount % 1 ? amount.toFixed(2) : String(amount);
  return {
    price,
    priceCurrency: currency,
    priceSpecification: { '@type': 'PriceSpecification', price, priceCurrency: currency, valueAddedTaxIncluded: siteConfig.tax.mode === 'included' },
  };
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

function deviceTimeZone(): string {
  if (typeof window === 'undefined') return '';
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

/** US visitors see dollars, once the Polar product has its USD price (siteConfig.usd). Entries ending in "/" match a whole group. */
export function usdPriceApplies(zone = deviceTimeZone()): boolean {
  const u = siteConfig.usd;
  return u.enabled && u.timeZones.some((z) => (z.endsWith('/') ? zone.startsWith(z) : zone === z));
}

/** Polar offers UPI when the checkout is in rupees: only the visitors shown the rupee price are told about it. */
export function upiApplies(): boolean {
  return regionalPriceApplies() && siteConfig.regional.local[deviceTimeZone()]?.currency === 'INR';
}

/** The price this visitor will be charged, in the page's language (browser only; see useDisplayPrice). */
export function formatVisitorPrice(locale: Locale): string {
  if (regionalPriceApplies()) return formatRegionalPrice(locale);
  if (usdPriceApplies())
    return new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency: 'USD', currencyDisplay: locale === 'en' ? 'narrowSymbol' : 'symbol' }).format(siteConfig.usd.amount);
  return formatPrice(locale);
}

/** The standard price as the FAQs write it by hand, in every language. */
const WRITTEN_PRICE = /4,99\s€|€4\.99|4\.99\sيورو|¥800|NT\$160|₩7,000|Rp\s?80\.000|190\sบาท/;

/** A sentence cut around the standard price it quotes: [before, after], or null when it quotes none. */
export function splitAtPrice(locale: Locale, text: string): [string, string] | null {
  const standard = formatPrice(locale);
  const at = text.indexOf(standard);
  if (at >= 0) return [text.slice(0, at), text.slice(at + standard.length)];
  const m = WRITTEN_PRICE.exec(text);
  return m ? [text.slice(0, m.index), text.slice(m.index + m[0].length)] : null;
}

/** The same sentence with `price` in place of the standard one, taxes mentioned. Unchanged when it quotes none. */
export function quotePrice(locale: Locale, text: string, price = formatPrice(locale)): string {
  const parts = splitAtPrice(locale, text);
  return parts ? parts[0] + price + taxSuffix(locale) + parts[1] : text;
}
