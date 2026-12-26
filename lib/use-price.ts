'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/config/site';
import { formatPrice, formatVisitorPrice, taxSuffix } from '@/lib/pricing';

/**
 * The price to show in the tools. The static HTML carries the standard price; once in the
 * browser, a visitor in a lower-price region sees the regional price instead (and the
 * checkout opens the matching Polar link, see lib/pay-client.ts), and a US visitor dollars.
 */
export function useBarePrice(locale: Locale): string {
  const [price, setPrice] = useState(() => formatPrice(locale));
  useEffect(() => {
    setPrice(formatVisitorPrice(locale));
  }, [locale]);
  return price;
}

/** The same with "+ taxes" while Polar adds them on top: for buttons and sentences. */
export const useDisplayPrice = (locale: Locale): string => useBarePrice(locale) + taxSuffix(locale);
