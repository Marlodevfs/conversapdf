'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { CreditCard, Download, Mail, ShieldCheck, X } from 'lucide-react';
import { siteConfig, type Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { trackEvent } from '@/lib/track';
import type { CheckoutKind } from '@/lib/pay-client';
import Price from './Price';
import PayMethods from './PayMethods';
import TaxNote from './TaxNote';

/**
 * The last screen before Polar's window: what is bought, the price and its taxes, what the window
 * asks and why, what happens next and the refund, in the visitor's language. Polar's own window
 * says none of it.
 */
function CheckoutIntro({ locale, product, onAnswer }: { locale: Locale; product: string; onAnswer: (go: boolean) => void }) {
  const S = useStrings();
  const c = S.checkout;
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  const line = (icon: ReactNode, children: ReactNode) => (
    <li className="flex gap-3">
      <span className="mt-0.5 shrink-0 text-leaf">{icon}</span>
      <span>{children}</span>
    </li>
  );
  const size = 'h-4 w-4';

  return (
    <dialog
      ref={ref}
      aria-labelledby="checkout-intro"
      onCancel={(e) => {
        e.preventDefault();
        onAnswer(false);
      }}
      onClick={(e) => e.target === ref.current && onAnswer(false)}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/50"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 id="checkout-intro" className="text-xl font-bold tracking-tight">
            {c.title}
          </h2>
          <button type="button" onClick={() => onAnswer(false)} aria-label={c.back} className="-me-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink/70 hover:bg-paper">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="mt-3 rounded-xl bg-leaf-light p-4">
          <p className="text-sm font-semibold">ConversaPDF · {product}</p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight">
            <Price locale={locale} small="text-sm" />
          </p>
          <p className="mt-1 text-sm text-ink/80">
            <TaxNote locale={locale} />
          </p>
        </div>
        <ul className="mt-4 space-y-3 text-sm leading-snug">
          {line(<ShieldCheck className={size} aria-hidden />, S.buy.guarantee)}
          {line(<CreditCard className={size} aria-hidden />, `${c.window}${siteConfig.checkoutTranslated || !c.english ? '' : ` ${c.english}`}`)}
          {line(<Mail className={size} aria-hidden />, `${c.email} ${c.address}`)}
          {line(<Download className={size} aria-hidden />, c.after)}
        </ul>
        {/* Stays in view on small phones, where the text above scrolls. */}
        <div className="sticky bottom-0 -mx-5 -mb-5 mt-2 bg-surface px-5 pb-4 pt-3 sm:-mx-6 sm:-mb-6 sm:px-6">
        <button
          type="button"
          autoFocus
          onClick={() => onAnswer(true)}
          className="mb-2 flex w-full items-center justify-center rounded-xl bg-leaf px-3 py-3.5 text-base font-bold text-surface hover:bg-leaf-dark"
        >
          {c.go}
        </button>
        <PayMethods locale={locale} />
        </div>
      </div>
    </dialog>
  );
}

/** `ask(product)` shows that screen and resolves true when the visitor goes on to pay. Render `intro` somewhere in the tool. */
export function useCheckoutIntro(locale: Locale, kind: CheckoutKind): { ask: (product: string) => Promise<boolean>; intro: ReactNode } {
  const [asked, setAsked] = useState<{ product: string; answer: (go: boolean) => void } | null>(null);
  const ask = useCallback(
    (product: string) =>
      new Promise<boolean>((resolve) => {
        trackEvent('checkout_intro', kind);
        setAsked({
          product,
          answer: (go) => {
            setAsked(null);
            resolve(go);
          },
        });
      }),
    [kind]
  );
  return { ask, intro: asked && <CheckoutIntro locale={locale} product={asked.product} onAnswer={asked.answer} /> };
}
