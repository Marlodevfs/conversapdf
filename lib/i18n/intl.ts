import type { Locale } from '@/config/site';

/** BCP 47 tag used with Intl for each language of the site. */
export const intlLocale: Record<Locale, string> = {
  es: 'es-ES',
  pt: 'pt-BR',
  it: 'it-IT',
  fr: 'fr-FR',
  de: 'de-DE',
  en: 'en-GB',
  ja: 'ja-JP',
  ko: 'ko-KR',
  // Gregorian calendar on purpose: Thai locales default to Buddhist-era years, which would not match the dates in the chat.
  th: 'th-TH-u-ca-gregory',
  'zh-tw': 'zh-TW',
  // Gregorian calendar and Latin digits on purpose: plain 'ar' regions default to Hijri or Arabic-Indic digits, which would not match the chat's dates.
  ar: 'ar-u-ca-gregory-nu-latn',
  id: 'id-ID',
  tr: 'tr-TR',
};
