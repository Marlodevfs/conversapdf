import { Clock, Lock, Tag } from 'lucide-react';
import Link from 'next/link';
import { siteConfig, type Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { useDisplayPrice } from '@/lib/use-price';

/**
 * Three plain facts next to the drop zone, before any file is chosen: nothing
 * leaves the browser, dates and times are kept, what is free and what is not.
 */
export default function TrustStrip({ locale }: { locale: Locale }) {
  const S = useStrings();
  const price = useDisplayPrice(locale);
  const t = S.ui;
  const s = S.trust;
  return (
    <ul className="mt-4 space-y-2 text-sm text-ink/85">
      <li className="flex gap-2.5">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
        <span>{t.hero.privacy}</span>
      </li>
      <li className="flex gap-2.5">
        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
        <span>{s.times}</span>
      </li>
      <li className="flex gap-2.5">
        <Tag className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
        <span>
          {s.limits(siteConfig.free.messages, siteConfig.free.screenshots, price, t.plans.proof.name)}{' '}
          <Link href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
            {t.footer.refund}
          </Link>
        </span>
      </li>
    </ul>
  );
}
