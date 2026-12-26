'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, CreditCard, Download, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { useDisplayPrice } from '@/lib/use-price';
import { trackEvent } from '@/lib/track';
import { upiApplies } from '@/lib/pricing';
import SampleProofLink from './SampleProofLink';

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
}) {
  const S = useStrings();
  const t = S.ui;
  const b = S.buy;
  const price = useDisplayPrice(locale);
  const ref = useRef<HTMLDivElement>(null);
  // The bar shows only while the offer is still further down the page.
  const [below, setBelow] = useState(false);
  const seen = useRef(false);
  // Decided in the browser, like the price: the checkout offers UPI to buyers charged in rupees.
  const [upi, setUpi] = useState(false);
  useEffect(() => setUpi(upiApplies()), []);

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
        <div className="flex items-start justify-between gap-3">
          <p className="text-base font-bold leading-snug sm:text-lg">{title}</p>
          <p className="shrink-0 whitespace-nowrap text-2xl font-extrabold tracking-tight">{price}</p>
        </div>
        {subtitle && <p className="mt-1 text-sm text-ink/80">{subtitle}</p>}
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
        <button
          type="button"
          onClick={onUnlock}
          disabled={disabled}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-4 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
        >
          <Download className="hidden h-5 w-5 shrink-0 sm:block" aria-hidden />
          {cta}
        </button>
        <p className="mt-2 text-center text-sm text-ink/85">{reassure.join(' • ')}</p>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-center text-xs text-ink/70">
          <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {upi ? `UPI${locale === 'ja' || locale === 'zh-tw' ? '、' : locale === 'ar' ? '، ' : ', '}${locale === 'de' ? b.methods : b.methods.charAt(0).toLowerCase() + b.methods.slice(1)}` : b.methods}
        </p>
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

      {below && kind !== 'analyzer' && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_24px_-16px_rgba(15,23,42,.35)] backdrop-blur sm:hidden">
          <button
            type="button"
            onClick={onUnlock}
            disabled={disabled}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-3.5 text-base font-bold text-white hover:bg-leaf-dark disabled:opacity-50"
          >
            <Download className="hidden h-5 w-5 shrink-0 min-[375px]:block" aria-hidden />
            <span className="truncate">{cta}</span>
            <span className="shrink-0 opacity-90">· {price}</span>
          </button>
        </div>
      )}
    </>
  );
}
