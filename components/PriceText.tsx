'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/config/site';
import { formatPrice, formatVisitorPrice, splitAtPrice } from '@/lib/pricing';

/**
 * A FAQ answer that quotes the price. The static HTML (and the structured data) keeps the
 * standard price; a visitor charged another one reads that one, as in the rest of the page.
 */
export default function PriceText({ locale, text }: { locale: Locale; text: string }) {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    const price = formatVisitorPrice(locale);
    const parts = price === formatPrice(locale) ? null : splitAtPrice(locale, text);
    setShown(parts ? parts[0] + price + parts[1] : text);
  }, [locale, text]);
  return <>{shown}</>;
}
