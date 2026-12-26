'use client';

import { siteConfig } from '@/config/site';
import { useStrings } from '@/components/strings/context';

/** After a download: an email link, so nothing is collected here and only real words can ever be quoted. */
export default function ReviewAsk() {
  const b = useStrings().buy;
  return (
    <p className="mt-3 border-t border-leaf/20 pt-3">
      {b.review}{' '}
      <a href={`mailto:${siteConfig.contact.email}?subject=ConversaPDF`} className="font-semibold underline underline-offset-2">
        {b.reviewCta}
      </a>
    </p>
  );
}
