'use client';

import { lazy, Suspense, type ReactNode } from 'react';
import type { Locale } from '@/config/site';

/**
 * The strings of the interactive tools, one chunk per language, loaded on demand:
 * the browser downloads the page's language only, not the thirteen. The server
 * renders the strings into the HTML; until the chunk arrives the browser keeps that
 * HTML on screen (it only waits to hydrate it), so nothing blinks.
 */
const providers: Record<Locale, ReturnType<typeof lazy<(p: { children: ReactNode }) => ReactNode>>> = {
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

export default function Strings({ locale, children }: { locale: Locale; children: ReactNode }) {
  const P = providers[locale];
  return (
    <Suspense fallback={null}>
      <P>{children}</P>
    </Suspense>
  );
}
