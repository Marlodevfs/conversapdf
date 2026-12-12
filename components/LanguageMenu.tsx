'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';

/** `code` is the URL segment, `hreflang` the tag the page's alternates use for it. */
type Lang = { code: string; hreflang: string; name: string };

/**
 * Language picker. Each link points to the same page in the other language:
 * the target is read from the page's own hreflang alternates, with that
 * language's home page as the fallback (and as the no-JavaScript href).
 */
export default function LanguageMenu({ current, langs, label }: { current: string; langs: Lang[]; label: string }) {
  const pathname = usePathname();
  const [hrefs, setHrefs] = useState<Record<string, string>>({});
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const map: Record<string, string> = {};
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
      try {
        map[l.hreflang] = new URL(l.href).pathname;
      } catch {}
    });
    setHrefs(map);
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <details ref={ref} className="relative">
      <summary
        aria-label={`${label}: ${current}`}
        className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-1.5 rounded-full border border-sand bg-surface px-3 text-sm font-semibold uppercase text-ink/80 hover:border-leaf hover:text-ink [&::-webkit-details-marker]:hidden"
      >
        <Globe className="h-4 w-4 shrink-0" aria-hidden />
        {current}
      </summary>
      <ul className="absolute end-0 z-30 mt-2 min-w-[10rem] overflow-hidden rounded-xl border border-sand bg-surface py-1 shadow-[0_16px_32px_-16px_rgba(15,23,42,.25)]">
        {langs.map((l) => (
          <li key={l.code}>
            <a
              href={hrefs[l.hreflang] || `/${l.code}`}
              hrefLang={l.hreflang}
              lang={l.hreflang}
              aria-current={l.code === current ? 'true' : undefined}
              className={`flex min-h-[44px] items-center gap-2.5 px-4 text-sm hover:bg-paper ${l.code === current ? 'font-bold text-leaf' : 'text-ink'}`}
            >
              {/* The same mark for every language: flags stand for countries, not languages. */}
              <span aria-hidden className="w-11 shrink-0 rounded-md border border-sand bg-paper py-0.5 text-center text-xs font-semibold uppercase tracking-wide text-ink/70">{l.code}</span>
              {l.name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
