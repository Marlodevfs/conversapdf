'use client';

import { lazy, type ReactNode } from 'react';
import type { Locale } from '@/config/site';

type Provider = (p: { children: ReactNode }) => ReactNode;

/**
 * The strings of the interactive tools, one chunk per language, loaded on demand:
 * the browser downloads the page's language only, not the thirteen.
 */
const lazyProviders: Record<Locale, ReturnType<typeof lazy<Provider>>> = {
  es: lazy(() => import('./es')),
  pt: lazy(() => import('./pt')),
  it: lazy(() => import('./it')),
  fr: lazy(() => import('./fr')),
  de: lazy(() => import('./de')),
  en: lazy(() => import('./en')),
  ja: lazy(() => import('./ja')),
  ko: lazy(() => import('./ko')),
  th: lazy(() => import('./th')),
  'zh-tw': lazy(() => import('./zhtw')),
  ar: lazy(() => import('./ar')),
  id: lazy(() => import('./id')),
  tr: lazy(() => import('./tr')),
};

/**
 * While the HTML is prerendered, the providers themselves: a lazy one would suspend
 * on its first render. In the browser `typeof window` is a constant, so this branch
 * and its imports are left out of the bundle.
 */
const prerenderProviders: Record<Locale, Provider> | null =
  typeof window === 'undefined'
    ? {
        es: require('./es').default,
        pt: require('./pt').default,
        it: require('./it').default,
        fr: require('./fr').default,
        de: require('./de').default,
        en: require('./en').default,
        ja: require('./ja').default,
        ko: require('./ko').default,
        th: require('./th').default,
        'zh-tw': require('./zhtw').default,
        ar: require('./ar').default,
        id: require('./id').default,
        tr: require('./tr').default,
      }
    : null;

/**
 * No Suspense boundary here, on purpose: React writes a boundary that is ready but
 * large, past the first 12.8 KB of HTML, into a hidden block at the end of the page,
 * and the footer could paint first. Without one, the prerender simply includes the
 * page in place; in the browser, hydration waits for the language chunk while the
 * prerendered HTML stays on screen, so nothing moves.
 */
export default function Strings({ locale, children }: { locale: Locale; children: ReactNode }) {
  const P = prerenderProviders ? prerenderProviders[locale] : lazyProviders[locale];
  return <P>{children}</P>;
}
