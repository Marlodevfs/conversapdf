import { hasFeature, type Locale } from '@/config/site';
import { analyzer } from '@/lib/analyzer/i18n';
import { guideByKey, type GuideKey } from '@/lib/guides';
import { screenStrings } from '@/lib/screens/i18n';

/**
 * Path of an optional page in a language, or null when that language does not
 * have it. Feed these to hreflangMap, links and the sitemap so that nothing
 * ever points to a page that does not exist.
 */
export const analyzerPath = (l: Locale): string | null => (hasFeature(l, 'analyzer') ? `/${l}/${analyzer(l).slug}` : null);
export const screensPath = (l: Locale): string | null => (hasFeature(l, 'screens') ? `/${l}/${screenStrings(l).slug}` : null);
export const guidePath = (l: Locale, key: GuideKey): string | null => {
  const g = guideByKey(l, key);
  return g ? `/${l}/${g.slug}` : null;
};
