import { defaultLocale, publicLocales, localeInfo, siteConfig, type Locale } from '@/config/site';

/**
 * The hreflang alternates of one page. `path` gives the path of the page in a
 * language (e.g. "/fr/analyse-conversation-whatsapp"), or null when that
 * language does not have the page: it is then left out, so every alternate
 * listed points to a real page. `x-default` points to the default language.
 *
 * Alternates are always the full set, including the page itself (Google
 * ignores a set that is not reciprocal).
 */
export function hreflangMap(path: (locale: Locale) => string | null, xDefault = true): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of publicLocales) {
    const p = path(l);
    if (p != null) map[localeInfo[l].hreflang] = `${siteConfig.url}${p}`;
  }
  if (xDefault) {
    const p = path(defaultLocale);
    if (p != null) map['x-default'] = `${siteConfig.url}${p}`;
  }
  return map;
}
