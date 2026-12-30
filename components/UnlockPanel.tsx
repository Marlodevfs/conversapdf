'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Download, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { useDisplayPrice } from '@/lib/use-price';
import { trackEvent } from '@/lib/track';
import SampleProofLink from './SampleProofLink';
import Price from './Price';
import PayMethods from './PayMethods';
import TaxNote from './TaxNote';

/**
 * The one offer: a single payment unlocks every PDF version of this file. Says what is ready, lists plain facts about
 * what is included, then the button and three facts about the payment under it.
 *
 * On a phone the offer sits below the stats, the preview and the options: until it is
 * scrolled to, a bar pinned to the bottom of the screen carries the same button. Not on the
 * analyzer: a price over the free statistics would read as if they were paid.
 */
export default function UnlockPanel({
  locale,
  title,
  subtitle,
  kind,
  points,
  cta,
  reassure,
  onUnlock,
  disabled,
  pinned = true,
}: {
  locale: Locale;
  title: string;
  subtitle?: string;
  /** For the analytics event once the offer has been on screen. */
  kind: 'chat' | 'analyzer' | 'screenshots';
  /** What the payment unlocks, one fact per line. */
  points: string[];
  /** Label of the buy button. */
  cta: string;
  /** Under the button, joined with " • ". */
  reassure: string[];
  onUnlock: () => void;
  disabled?: boolean;
  /** The bar at the bottom of a phone while the offer is further down. */
  pinned?: boolean;
}) {
  const S = useStrings();
  const t = S.ui;
  const b = S.buy;
  const price = useDisplayPrice(locale);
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
      <div ref={ref} id="unlock" className="scroll-mt-24 rounded-xl border-2 border-leaf p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="text-base font-bold leading-snug sm:text-lg">{title}</p>
          <p className="text-2xl font-extrabold tracking-tight">
            <Price locale={locale} />
          </p>
        </div>
        <p className="mt-1 text-xs text-ink/75">
          <TaxNote locale={locale} />
        </p>
        {subtitle && <p className="mt-2 text-sm text-ink/80">{subtitle}</p>}
        <ul className="mt-3 space-y-2 text-sm">
          {points.map((x) => (
            <li key={x} className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
              <span>{x}</span>
            </li>
          ))}
        </ul>
        {kind !== 'screenshots' && (
          <div className="mt-2">
            <SampleProofLink locale={locale} />
          </div>
        )}
        {/* Right above the button: the refund is read before the click. */}
        <p className="mt-4 flex items-start gap-2 border-t border-sand pt-4 text-sm text-ink/80">
          <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
          <span>
            {b.guarantee}{' '}
            <a href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
              {t.footer.refund}
            </a>
          </span>
        </p>
        <button
          type="button"
          onClick={onUnlock}
          disabled={disabled}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-4 text-base font-bold text-surface shadow-[0_12px_24px_-10px_rgba(17,24,39,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
        >
          <Download className="hidden h-5 w-5 shrink-0 sm:block" aria-hidden />
          {cta}
        </button>
        <p className="mt-2 text-center text-sm text-ink/85">{reassure.join(' • ')}</p>
        <div className="mt-1">
          <PayMethods locale={locale} />
        </div>
      </div>

      {below && pinned && kind !== 'analyzer' && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_24px_-16px_rgba(15,23,42,.35)] backdrop-blur sm:hidden">
          <button
            type="button"
            onClick={onUnlock}
            disabled={disabled}
            className="flex w-full flex-col items-center justify-center rounded-xl bg-leaf px-3 py-2.5 text-center text-base font-bold text-surface hover:bg-leaf-dark disabled:opacity-50"
          >
            <span className="max-w-full truncate">{S.paywall.chat.cta}</span>
            <span className="text-[13px] font-semibold leading-tight">
              {price} · {S.checkout.guarantee}
            </span>
          </button>
        </div>
      )}
    </>
  );
}
