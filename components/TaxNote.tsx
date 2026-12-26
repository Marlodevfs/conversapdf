'use client';

import { siteConfig, type Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { formatPrice, priceFor, taxExampleTotal } from '@/lib/pricing';
import { useBarePrice } from '@/lib/use-price';

/** What happens to the price at the payment: taxes on top (with a real total, for the visitors charged in euros) or already in it. */
export default function TaxNote({ locale }: { locale: Locale }) {
  const c = useStrings().checkout;
  const price = useBarePrice(locale);
  if (siteConfig.tax.mode === 'included') return <>{c.taxIncluded}</>;
  const euros = priceFor(locale).currency === 'EUR' && price === formatPrice(locale);
  return (
    <>
      {c.taxNote}
      {euros && ` ${c.taxExample.replace('{t}', taxExampleTotal(locale))}`}
    </>
  );
}
