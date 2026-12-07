import { siteConfig, type Locale } from '@/config/site';
import { intlLocale } from '@/lib/i18n/pdf';

export type PriceEdition = 'text' | 'photos' | 'proof';

/**
 * Prices shown on the site. They must match the prices set on the Polar products
 * (Products > edit > Currencies). Languages not listed here show the euro prices
 * from siteConfig. Polar picks the checkout currency from the buyer's location, not
 * from the page language, so a Japanese-speaking visitor abroad may still pay in euros.
 */
const local: Partial<Record<Locale, { currency: string; prices: Record<PriceEdition, number> }>> = {
  ja: { currency: 'JPY', prices: { text: 800, photos: 1400, proof: 2400 } },
  ko: { currency: 'KRW', prices: { text: 7000, photos: 12000, proof: 20000 } },
  th: { currency: 'THB', prices: { text: 190, photos: 340, proof: 570 } },
  'zh-tw': { currency: 'TWD', prices: { text: 160, photos: 290, proof: 480 } },
  id: { currency: 'IDR', prices: { text: 80000, photos: 145000, proof: 240000 } },
};

export function priceFor(locale: Locale, edition: PriceEdition): { amount: number; currency: string } {
  const l = local[locale];
  return l ? { amount: l.prices[edition], currency: l.currency } : { amount: siteConfig.prices[edition], currency: siteConfig.prices.currency };
}

/** "€4.99", "¥800", "₩7,000" ... in the page's language. */
export function formatPrice(locale: Locale, edition: PriceEdition): string {
  const { amount, currency } = priceFor(locale, edition);
  // zh-TW writes TWD as a bare "$", which reads as US dollars to anyone else.
  if (currency === 'TWD') return `NT$${amount.toLocaleString('en')}`;
  return new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency, maximumFractionDigits: amount % 1 ? 2 : 0, minimumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
}

/** Decimal string for structured data (JSON-LD Offer.price). */
export const priceValue = (locale: Locale, edition: PriceEdition) => {
  const { amount, currency } = priceFor(locale, edition);
  return { price: amount % 1 ? amount.toFixed(2) : String(amount), priceCurrency: currency };
};

/** Messages that count toward the free limit: the ones someone wrote (system lines are free). */
export function countedMessages(messages: { author: string | null }[]): number {
  return messages.filter((m) => m.author).length;
}

/** Same rule everywhere (home page, analyzer): past this, the PDF is paid. */
export function isOverFreeLimit(messages: { author: string | null }[]): boolean {
  return countedMessages(messages) > siteConfig.free.messages;
}
