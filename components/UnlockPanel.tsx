'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, CreditCard, Download, Lock, Receipt, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { buy } from '@/lib/i18n/trust';
import { formatPrice } from '@/lib/pricing';
import { trackEvent } from '@/lib/track';

/**
 * The one offer: a single payment unlocks every version of the PDF. Names what this
 * file becomes, lists what is included, puts the price on the button and three plain
 * facts about the payment under it.
 *
 * On a phone the offer sits below the stats, the preview and the options: until it is
 * scrolled to, a bar pinned to the bottom of the screen carries the same button.
 */
export default function UnlockPanel({
  locale,
  title,
  kind,
  items,
  onUnlock,
  disabled,
}: {
  locale: Locale;
  /** What the visitor gets, e.g. "Your full PDF: 1,240 messages". */
  title: string;
  /** For the analytics event once the offer has been on screen. */
  kind: 'chat' | 'screenshots';
  /** The versions this file gets once paid. */
  items: { name: string; desc: string }[];
  onUnlock: () => void;
  disabled?: boolean;
}) {
  const t = ui(locale);
  const b = buy[locale];
  const price = formatPrice(locale);
  const ref = useRef<HTMLDivElement>(null);
  // The bar shows only while the offer is still further down the page.
  const [below, setBelow] = useState(false);
  const seen = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      setBelow(!e.isIntersecting && e.boundingClientRect.top > 0);
      if (e.isIntersecting && !seen.current) {
        seen.current = true;
        trackEvent('paywall_seen', kind);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [kind]);

  return (
    <>
      <div ref={ref} className="rounded-xl border-2 border-leaf p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-base font-bold leading-snug sm:text-lg">{title}</p>
            <p className="mt-0.5 text-sm text-ink/80">{b.bundle}</p>
          </div>
          <p className="shrink-0 whitespace-nowrap text-2xl font-extrabold tracking-tight">{price}</p>
        </div>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((x) => (
            <li key={x.name} className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
              <span>
                <span className="font-semibold">{x.name}</span>
                <span className="text-ink/80"> — {x.desc}</span>
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onUnlock}
          disabled={disabled}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-4 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
        >
          <Download className="hidden h-5 w-5 shrink-0 sm:block" aria-hidden />
          {b.unlock(price)}
        </button>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-sm text-ink/80">
          <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {b.methods}
        </p>
        <ul className="mt-4 grid gap-2 text-sm text-ink/85 sm:grid-cols-3">
          {b.reassure.map((line, i) => {
            const Icon = [Receipt, Lock, Download][i];
            return (
              <li key={line} className="flex gap-2">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                {line}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 flex items-start gap-2 border-t border-sand pt-3 text-sm text-ink/80">
          <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
          <span>
            {b.guarantee}{' '}
            <a href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
              {t.footer.refund}
            </a>
          </span>
        </p>
      </div>

      {below && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_24px_-16px_rgba(15,23,42,.35)] backdrop-blur sm:hidden">
          <button
            type="button"
            onClick={onUnlock}
            disabled={disabled}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-3.5 text-base font-bold text-white hover:bg-leaf-dark disabled:opacity-50"
          >
            <Download className="hidden h-5 w-5 shrink-0 min-[375px]:block" aria-hidden />
            {b.unlock(price)}
          </button>
        </div>
      )}
    </>
  );
}
