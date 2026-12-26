'use client';

import type { Locale } from '@/config/site';
import { taxSuffix } from '@/lib/pricing';
import { useBarePrice } from '@/lib/use-price';

/** The price where it stands alone, with "+ taxes" in small next to it: the standard price, then the regional one where it applies. */
export default function Price({ locale, small = 'text-xs' }: { locale: Locale; small?: string }) {
  const tax = taxSuffix(locale);
  return (
    <>
      <span className="whitespace-nowrap">{useBarePrice(locale)}</span>
      {tax && <span className={`whitespace-nowrap font-sans font-semibold tracking-normal text-ink/80 ${small}`}>{tax}</span>}
    </>
  );
}
