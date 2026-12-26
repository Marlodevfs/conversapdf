'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/config/site';
import { formatVisitorPrice, quotePrice } from '@/lib/pricing';

/**
 * A sentence that quotes the price. The static HTML (and the structured data) keeps the
 * standard price; a visitor charged another one reads that one, as in the rest of the page.
 */
export default function PriceText({ locale, text }: { locale: Locale; text: string }) {
  const [shown, setShown] = useState(() => quotePrice(locale, text));
  useEffect(() => {
    setShown(quotePrice(locale, text, formatVisitorPrice(locale)));
  }, [locale, text]);
  return <>{shown}</>;
}
