import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { publicLocales as locales, siteConfig } from '@/config/site';
import { hreflangMap } from '@/lib/alternates';
import { legalSlugs } from '@/lib/i18n/legal';
import { guidesFor } from '@/lib/guides';
import { analyzerPath, guidePath, screensPath } from '@/lib/pages';
import { contentUpdated } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  // Date of the last real content change: bump it in lib/seo when pages change.
  const updated = new Date(contentUpdated);
  const alternates = (suffix: string) => ({ languages: hreflangMap((l) => `/${l}${suffix}`) });
  return [
    ...locales.map((l) => ({
      url: `${siteConfig.url}/${l}`,
      lastModified: updated,
      changeFrequency: 'weekly' as const,
      priority: 1,
      alternates: alternates(''),
    })),
    ...locales.flatMap((l) =>
      guidesFor(l).map((g) => ({
        url: `${siteConfig.url}/${l}/${g.slug}`,
        lastModified: g.updated ? new Date(g.updated) : updated,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: { languages: hreflangMap((x) => guidePath(x, g.key)) },
      }))
    ),
    ...locales.filter(analyzerPath).map((l) => ({
      url: `${siteConfig.url}${analyzerPath(l)}`,
      lastModified: updated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: hreflangMap(analyzerPath) },
    })),
    ...locales.filter(screensPath).map((l) => ({
      url: `${siteConfig.url}${screensPath(l)}`,
      lastModified: updated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: hreflangMap(screensPath) },
    })),
    ...locales.flatMap((l) =>
      legalSlugs.map((s) => ({
        url: `${siteConfig.url}/${l}/${s}`,
        lastModified: updated,
        changeFrequency: 'yearly' as const,
        priority: 0.2,
        alternates: alternates(`/${s}`),
      }))
    ),
  ];
}
