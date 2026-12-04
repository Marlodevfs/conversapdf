import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { locales, siteConfig } from '@/config/site';
import { hreflangMap } from '@/lib/alternates';
import { legalSlugs } from '@/lib/i18n/legal';
import { guideByKey, guideKeys } from '@/lib/guides';
import { analyzer } from '@/lib/analyzer/i18n';
import { screenStrings } from '@/lib/screens/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  // Date of the last real content change: bump it when pages change.
  const updated = new Date('2026-12-02');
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
      guideKeys.map((k) => ({
        url: `${siteConfig.url}/${l}/${guideByKey(l, k).slug}`,
        lastModified: updated,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: { languages: hreflangMap((x) => `/${x}/${guideByKey(x, k).slug}`) },
      }))
    ),
    ...locales.map((l) => ({
      url: `${siteConfig.url}/${l}/${analyzer(l).slug}`,
      lastModified: updated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: hreflangMap((x) => `/${x}/${analyzer(x).slug}`) },
    })),
    ...locales.map((l) => ({
      url: `${siteConfig.url}/${l}/${screenStrings(l).slug}`,
      lastModified: updated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: hreflangMap((x) => `/${x}/${screenStrings(x).slug}`) },
    })),
    ...locales.flatMap((l) =>
      legalSlugs.map((s) => ({
        url: `${siteConfig.url}/${l}/${s}`,
        lastModified: updated,
        changeFrequency: 'yearly' as const,
        priority: 0.2,
      }))
    ),
  ];
}
