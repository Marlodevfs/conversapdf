export const locales = ['es', 'pt', 'it', 'fr', 'de', 'en', 'ja', 'ko', 'th', 'zh-tw', 'ar', 'id', 'tr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/**
 * Per-language facts that are not text: the BCP-47 tag used in `lang` and
 * hreflang (it can differ from the URL segment, e.g. /zh-tw/ -> zh-TW) and the
 * writing direction. Add a line here with each new language.
 */
export const localeInfo: Record<Locale, { hreflang: string; dir: 'ltr' | 'rtl' }> = {
  es: { hreflang: 'es', dir: 'ltr' },
  pt: { hreflang: 'pt', dir: 'ltr' },
  it: { hreflang: 'it', dir: 'ltr' },
  fr: { hreflang: 'fr', dir: 'ltr' },
  de: { hreflang: 'de', dir: 'ltr' },
  en: { hreflang: 'en', dir: 'ltr' },
  ja: { hreflang: 'ja', dir: 'ltr' },
  ko: { hreflang: 'ko', dir: 'ltr' },
  th: { hreflang: 'th', dir: 'ltr' },
  'zh-tw': { hreflang: 'zh-TW', dir: 'ltr' },
  ar: { hreflang: 'ar', dir: 'rtl' },
  id: { hreflang: 'id', dir: 'ltr' },
  tr: { hreflang: 'tr', dir: 'ltr' },
};

/**
 * Optional sections a language can offer on top of the home page and the legal pages
 * (which every language has): the export guides, the chat analyzer and the screenshots tool.
 * A new language can start with a few of them. `npm run test:locales` checks that what is
 * declared here is what exists in the content files.
 */
/**
 * Languages whose pages are built but not published: no sitemap entry, no
 * hreflang, no language menu or footer link, and `noindex`. A language stays
 * here until a native speaker has reviewed its texts (see docs/LOCALES.md).
 */
export const hiddenLocales: readonly Locale[] = [];
export const publicLocales: readonly Locale[] = locales.filter((l) => !hiddenLocales.includes(l));
export const isHidden = (locale: Locale) => hiddenLocales.includes(locale);

/**
 * Languages kept out of Google only (`googlebot: noindex`): online for visitors, Bing and the
 * AI assistants, still in the sitemap so Google comes back and reads the tag. Since 26 December
 * 2026, when Google showed none of the site's pages: fewer, stronger pages. The legal pages of
 * every language are treated the same way. Empty the list to undo.
 */
export const googleHiddenLocales: readonly Locale[] = ['ko', 'th', 'ar', 'id', 'tr'];
export const noGoogle = { index: true, follow: true, googleBot: { index: false, follow: true } } as const;

/**
 * Languages whose main messenger (LINE, KakaoTalk) exports text only, with no photos: the home page
 * pricing then shows just the text and evidence editions. Someone who loads a WhatsApp .zip with
 * photos still gets all three editions in the converter.
 */
export const textOnlyHome: readonly Locale[] = ['ja', 'ko', 'th', 'zh-tw'];

export type Feature = 'guides' | 'analyzer' | 'screens';
const everything = ['guides', 'analyzer', 'screens'] as const;
export const localeFeatures: Record<Locale, readonly Feature[]> = {
  es: everything,
  pt: everything,
  it: everything,
  fr: everything,
  de: everything,
  en: everything,
  ja: everything,
  ko: everything,
  th: everything,
  'zh-tw': everything,
  ar: everything,
  id: everything,
  tr: everything,
};
export const hasFeature = (locale: Locale, feature: Feature) => localeFeatures[locale].includes(feature);

/** Value for the `dir` attribute: only set for right-to-left languages. */
export const htmlDir = (locale: Locale) => (localeInfo[locale].dir === 'rtl' ? 'rtl' : undefined);

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const siteConfig = {
  name: 'ConversaPDF',
  domain: 'conversapdf.com',
  url: 'https://conversapdf.com',
  contact: { email: 'support@conversapdf.com' },
  /** GoatCounter site code (https://<code>.goatcounter.com). Empty = no analytics. */
  goatcounter: 'conversapdf',
  /**
   * Legal notice. TO FILL IN before selling: French law (LCEN art. 6) requires
   * the publisher's identity on the site. Empty fields are simply not displayed.
   */
  legal: {
    publisherName: 'ConversaPDF',
    publisherStatus: '',
    publisherAddress: '',
    host: { name: 'Cloudflare, Inc.', address: '101 Townsend St, San Francisco, CA 94107, USA' },
  },
  /** The one price, shown on the site: it unlocks every version of the PDF. Must match the Polar product. */
  price: { amount: 4.99, currency: 'EUR' },
  /**
   * How Polar treats taxes on that price (Settings > Payments > Default tax behavior, and the product's own setting).
   * 'included': the price shown is the final one (checked in Polar's window on 27 December 2026: France, total 4.99, taxes 0.83).
   * 'added': taxes come on top of it, and every price on the site says so. Change it with the setting in Polar, and with
   * the tax sentence in the terms (lib/i18n/legal.ts and the seven language files).
   */
  tax: { mode: 'included' as 'added' | 'included', exampleTotal: 5.99 },
  /** Polar's window follows the page's language: true once Polar has turned its translation (beta) on for this shop. */
  checkoutTranslated: false as boolean,
  /**
   * Free tier, no account: the text PDF of any chat is free. A chat with at most this
   * many messages gets the photos PDF for free too; a screenshot PDF is free up to this many
   * screenshots. The evidence edition is always paid.
   */
  free: { messages: 100, screenshots: 2 },
  /** Messages shown before the payment (in the page and in the preview PDF), whatever the free limit. */
  previewMessages: 25,
  /**
   * Polar checkout link, opened in an overlay over the page (no redirect, so
   * the chat loaded in memory stays there). One payment unlocks everything
   * for the file it was made for: every PDF version.
   */
  checkoutUrl: 'https://buy.polar.sh/polar_cl_rU0bpGlK61Kbis3nUHAdCVbI1vyfrEQ4Gtlde3Tu54l',
  /**
   * Lower price for countries where 4.99 € is a lot (South and Central Asia, parts of Africa
   * and South-East Asia): $0.99, ₹99 in India. Chosen in the browser from the device's time zone: nothing is sent
   * anywhere. Polar product « ConversaPDF – regional » (0.99 USD, 0.99 EUR, 99 INR); off if checkoutUrl is emptied.
   */
  regional: {
    checkoutUrl: 'https://buy.polar.sh/polar_cl_NFJpJW5JGKRVbUT6H5AjQjDv2i4UbbLZmCCyP4PwWRj',
    amount: 0.99,
    currency: 'USD',
    /**
     * India pays in rupees: Polar only offers UPI (India's usual way to pay) when the checkout is
     * in INR, from ₹50. The regional Polar product needs this INR price as a second currency;
     * Polar picks it from the buyer's location.
     */
    local: { 'Asia/Kolkata': { amount: 99, currency: 'INR' }, 'Asia/Calcutta': { amount: 99, currency: 'INR' } } as Record<string, { amount: number; currency: string }>,
    timeZones: [
      'Asia/Kolkata', 'Asia/Calcutta', 'Asia/Dhaka', 'Asia/Karachi', 'Asia/Kathmandu', 'Asia/Katmandu',
      'Asia/Colombo', 'Asia/Thimphu', 'Asia/Kabul', 'Asia/Almaty', 'Asia/Qostanay', 'Asia/Qyzylorda',
      'Asia/Aqtobe', 'Asia/Aqtau', 'Asia/Atyrau', 'Asia/Oral', 'Asia/Tashkent', 'Asia/Samarkand',
      'Asia/Bishkek', 'Asia/Dushanbe', 'Asia/Yangon', 'Asia/Rangoon', 'Asia/Manila', 'Asia/Ho_Chi_Minh',
      'Asia/Saigon', 'Africa/Lagos', 'Africa/Nairobi', 'Africa/Cairo', 'Africa/Accra', 'Africa/Addis_Ababa',
    ],
  },
  /**
   * US visitors (by the device's time zone) see the price in dollars. Polar charges in USD only
   * when the main product has a USD price: add it there first (same amount), then set `enabled`
   * to true. While false, they see the euro price Polar charges.
   */
  usd: {
    enabled: false as boolean,
    amount: 4.99,
    timeZones: [
      'America/New_York', 'America/Detroit', 'America/Chicago', 'America/Menominee', 'America/Denver',
      'America/Boise', 'America/Phoenix', 'America/Los_Angeles', 'America/Anchorage', 'America/Juneau',
      'America/Sitka', 'America/Metlakatla', 'America/Yakutat', 'America/Nome', 'America/Adak', 'Pacific/Honolulu',
      'America/Indianapolis', 'America/Louisville', 'America/Indiana/', 'America/Kentucky/', 'America/North_Dakota/',
    ],
  },
  /** Polar's embed script, loaded on the click to pay. Pinned (with its SRI hash) so a new release cannot change what runs on the payment step. */
  polarEmbedScript: {
    src: 'https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1.15/dist/embed.global.js',
    integrity: 'sha384-cahoDBb6jqcy/nI95rzv3Y/qHhTMk6K/P23HB8wK8Exw/CWv659cFJycoxNkEjEs',
  },
  /** Screenshots per PDF (phones run out of memory past this). */
  maxScreenshots: 200,
};
