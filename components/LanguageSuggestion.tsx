'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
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
      // At the bottom, clear of the title. On phones it goes away once an offer (#unlock) is on the page: the buy bar sits there.
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl items-center gap-2 rounded-2xl border border-sand bg-surface py-1.5 pe-1.5 ps-4 text-sm shadow-[0_16px_32px_-12px_rgba(15,23,42,.3)] sm:gap-3 sm:py-2 max-sm:[body:has(#unlock)_&]:hidden"
    >
      <p className="min-w-0 flex-1 font-medium text-ink">{opt.msg}</p>
      <a
        href={href}
        hrefLang={opt.hreflang}
        onClick={() => trackEvent('lang_suggest_accepted', opt.code)}
        className="flex min-h-11 items-center whitespace-nowrap rounded-full bg-leaf px-4 font-semibold text-surface hover:bg-leaf-dark"
      >
        {opt.go}
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label={opt.close}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink/70 hover:bg-paper hover:text-ink"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
    </div>
  );
}
