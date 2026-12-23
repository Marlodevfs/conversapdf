'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/config/site';
import { formatPrice, formatRegionalPrice, regionalPriceApplies } from '@/lib/pricing';

/**
 * The price to show in the tools. The static HTML carries the standard price; once in the
 * browser, a visitor in a lower-price region sees the regional price instead (and the
 * checkout opens the matching Polar link, see lib/pay-client.ts).
 */
export function useDisplayPrice(locale: Locale): string {
  const [price, setPrice] = useState(() => formatPrice(locale));
  useEffect(() => {
    setPrice(regionalPriceApplies() ? formatRegionalPrice(locale) : formatPrice(locale));
  }, [locale]);
  return price;
}
