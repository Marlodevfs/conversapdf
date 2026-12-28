import Link from 'next/link';
import { siteConfig, textOnlyHome, type Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { useDisplayPrice } from '@/lib/use-price';

/**
 * The foot of the upload card, before any file is chosen: what is free and what
 * is not. The privacy promise is already in the drop zone, so it is not repeated.
 */
export default function TrustStrip({ locale }: { locale: Locale }) {
  const S = useStrings();
  const price = useDisplayPrice(locale);
  const t = S.ui;
  const { screenshots, messages } = siteConfig.free;
  return (
    <p className="mt-3 border-t border-sand pt-3 text-sm leading-relaxed text-ink/80">
      {S.trust.prices(screenshots, textOnlyHome.includes(locale) ? null : messages, price, t.plans.proof.name)}{' '}
      <Link href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
        {t.footer.refund}
      </Link>
    </p>
  );
}
