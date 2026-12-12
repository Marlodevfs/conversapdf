import { Check, Download, Lock, Receipt, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { buy } from '@/lib/i18n/trust';
import { formatPrice } from '@/lib/pricing';

/**
 * The one offer: a single payment unlocks every version of the PDF. Lists what is
 * included, the price on the button, and three plain facts about the payment.
 */
export default function UnlockPanel({
  locale,
  items,
  onUnlock,
  disabled,
}: {
  locale: Locale;
  /** The versions this file gets once paid. */
  items: { name: string; desc: string }[];
  onUnlock: () => void;
  disabled?: boolean;
}) {
  const t = ui(locale);
  const b = buy[locale];
  const price = formatPrice(locale);
  return (
    <div className="rounded-xl border-2 border-leaf p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-lg font-bold">{b.bundle}</p>
        <p className="shrink-0 text-2xl font-extrabold tracking-tight">{price}</p>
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
        className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-2 rounded-xl bg-leaf px-5 py-4 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
      >
        <Lock className="h-5 w-5" aria-hidden />
        {b.unlock(price)}
        <span className="font-semibold opacity-90">({b.once})</span>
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
      <p className="mt-4 flex items-start gap-2 border-t border-sand pt-3 text-xs text-ink/75">
        <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
        <span>
          {b.guarantee}{' '}
          <a href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
            {t.footer.refund}
          </a>
        </span>
      </p>
    </div>
  );
}
