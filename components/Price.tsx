'use client';

import type { Locale } from '@/config/site';
import { useDisplayPrice } from '@/lib/use-price';

/** The price in a server-rendered page: the standard price, then the regional one where it applies. */
export default function Price({ locale }: { locale: Locale }) {
  return <>{useDisplayPrice(locale)}</>;
}
