'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Download, Lock, Receipt, ShieldCheck, X } from 'lucide-react';
import type { Locale } from '@/config/site';
import type { Edition } from '@/lib/pdf/ChatDocument';
import { ui } from '@/lib/i18n/ui';
import { buy } from '@/lib/i18n/trust';

export type Tier = {
  edition: Edition;
  name: string;
  price: string;
  features: string[];
  /** Why this tier cannot be bought for this file (e.g. no photos in the export). */
  disabled?: string;
  /** Button label when nothing is paid (free, or already bought). */
  cta?: string;
};

/**
 * The step between "I want this PDF" and the Polar checkout: the editions side by side,
 * the price on the button, and three plain facts about the payment. Opening Polar right
 * from a card left people paying without seeing what the other editions add.
 */
export default function BuyDialog({
  locale,
  tiers,
  initial,
  onClose,
  onConfirm,
}: {
  locale: Locale;
  tiers: Tier[];
  /** The edition the visitor clicked; null keeps the dialog closed. */
  initial: Edition | null;
  onClose: () => void;
  onConfirm: (edition: Edition) => void;
}) {
  const t = ui(locale);
  const b = buy[locale];
  const ref = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState<Edition | null>(initial);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (initial) {
      setPicked(initial);
      if (!d.open) d.showModal();
    } else if (d.open) d.close();
  }, [initial]);

  const tier = tiers.find((x) => x.edition === picked && !x.disabled);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="buy-title"
      className="m-auto w-[min(100%-1.5rem,58rem)] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/50"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id="buy-title" className="text-xl font-bold sm:text-2xl">
            {t.tool.choosePlan}
          </h2>
          <button type="button" onClick={onClose} className="-m-2 rounded-full p-2 text-ink/70 hover:bg-paper" aria-label={t.tool.threadsCancel}>
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div role="radiogroup" aria-labelledby="buy-title" className={`grid gap-3 ${tiers.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {tiers.map((x) => {
            const on = x.edition === picked && !x.disabled;
            return (
              <button
                key={x.edition}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={Boolean(x.disabled)}
                onClick={() => setPicked(x.edition)}
                className={`flex flex-col rounded-xl p-4 text-start transition-colors ${
                  on ? 'border-2 border-leaf bg-leaf-light/40' : 'border border-sand hover:border-leaf'
                } disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-sand`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      aria-hidden
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${on ? 'border-leaf' : 'border-ink/30'}`}
                    >
                      {on && <span className="h-2 w-2 rounded-full bg-leaf" />}
                    </span>
                    {x.name}
                  </span>
                  <span className="text-xl font-extrabold tracking-tight">{x.price}</span>
                </span>
                {x.disabled ? (
                  <span className="mt-2 text-sm text-ink/80">{x.disabled}</span>
                ) : (
                  <ul className={`mt-3 space-y-1.5 text-sm text-ink/85 ${on ? '' : 'hidden md:block'}`}>
                    {x.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!tier}
          onClick={() => tier && onConfirm(tier.edition)}
          className="mt-6 flex w-full flex-wrap items-center justify-center gap-x-2 rounded-xl bg-leaf px-5 py-4 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
        >
          {tier?.cta ? <Download className="h-5 w-5" aria-hidden /> : <Lock className="h-5 w-5" aria-hidden />}
          {tier ? tier.cta ?? b.unlock(tier.price) : t.tool.choosePlan}
          {tier && !tier.cta && <span className="font-semibold opacity-90">({b.once})</span>}
        </button>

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
        <p className="mt-4 flex items-start gap-2 border-t border-sand pt-4 text-xs text-ink/75">
          <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
          <span>
            {b.guarantee}{' '}
            <a href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
              {t.footer.refund}
            </a>
          </span>
        </p>
      </div>
    </dialog>
  );
}
