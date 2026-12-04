export const locales = ['es', 'pt', 'it', 'fr', 'de', 'en'] as const;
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
};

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
  /** Prices shown on the site. Must match the Polar prices. */
  prices: { text: 4.99, photos: 8.99, proof: 14.99, currency: 'EUR' },
  /**
   * Free tier, no account: a chat with at most this many messages gets the
   * text and photos PDFs for free; a screenshot PDF is free up to this many
   * screenshots. The evidence edition is always paid.
   */
  free: { messages: 100, screenshots: 5 },
  /** Screenshots per PDF (phones run out of memory past this). */
  maxScreenshots: 200,
};
