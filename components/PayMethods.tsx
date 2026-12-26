'use client';

import { useEffect, useState } from 'react';
import { CreditCard } from 'lucide-react';
import type { Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { upiApplies } from '@/lib/pricing';

/** The ways to pay this visitor will really find in Polar's window: Apple Pay on the devices that have it, UPI when charged in rupees. */
export default function PayMethods({ locale }: { locale: Locale }) {
  const c = useStrings().checkout;
  const [apple, setApple] = useState(false);
  const [upi, setUpi] = useState(false);
  useEffect(() => {
    setUpi(upiApplies());
    try {
      setApple(Boolean((window as any).ApplePaySession?.canMakePayments()));
    } catch {}
  }, []);
  const text = apple ? c.apple : c.card;
  const comma = locale === 'ja' || locale === 'zh-tw' ? '、' : locale === 'ar' ? '، ' : ', ';
  return (
    <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink/70">
      <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {upi ? `UPI${comma}${locale === 'de' ? text : text.charAt(0).toLowerCase() + text.slice(1)}` : text}
    </p>
  );
}
