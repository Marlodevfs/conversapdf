'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/track';

type Option = { code: string; hreflang: string; msg: string; go: string; close: string };

const KEY = 'lang-suggest-dismissed';

/** zh-TW, zh-HK, zh-MO and zh-Hant are the Traditional Chinese edition; other tags use their first two letters. */
const toCode = (tag: string) => {
  const t = tag.toLowerCase();
  return /^zh-(tw|hk|mo|hant)/.test(t) ? 'zh-tw' : t.slice(0, 2);
};

/**
 * Offers the same page in the visitor's browser language. It never redirects:
 * search engines must be able to reach every language version, and a visitor
 * who chose a language keeps it. The target is read from the page's own
 * hreflang alternates, falling back to that language's home page.
 */
export default function LanguageSuggestion({ current, options }: { current: string; options: Option[] }) {
  const [shown, setShown] = useState<{ opt: Option; href: string } | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
      const preferred = (navigator.languages?.length ? navigator.languages : [navigator.language])
        .map((l) => toCode(l || ''))
        .find((c) => options.some((o) => o.code === c));
      // Browser already matches the page, or none of its languages is offered.
      if (!preferred || preferred === current) return;
      const opt = options.find((o) => o.code === preferred)!;
      let href = `/${opt.code}`;
      document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
        if (l.hreflang.toLowerCase() === opt.hreflang.toLowerCase()) {
          try {
            href = new URL(l.href).pathname;
          } catch {}
        }
      });
      setShown({ opt, href });
    } catch {}
  }, [current, options]);

  if (!shown) return null;
  const { opt, href } = shown;
  const dismiss = () => {
    try {
      localStorage.setItem(KEY, '1');
    } catch {}
    setShown(null);
  };

  return (
    <div
      role="region"
      lang={opt.hreflang}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-sand bg-surface px-4 py-3 text-sm shadow-[0_16px_32px_-12px_rgba(15,23,42,.3)]"
    >
      <p className="min-w-0 flex-1 font-medium text-ink">{opt.msg}</p>
      <a
        href={href}
        hrefLang={opt.hreflang}
        onClick={() => trackEvent('lang_suggest_accepted', opt.code)}
        className="whitespace-nowrap rounded-full bg-leaf px-4 py-1.5 font-semibold text-white hover:bg-leaf-dark"
      >
        {opt.go}
      </a>
      <button type="button" onClick={dismiss} aria-label={opt.close} className="px-1 text-xl leading-none text-ink/60 hover:text-ink">
        ×
      </button>
    </div>
  );
}
