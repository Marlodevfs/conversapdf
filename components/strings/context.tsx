'use client';

import { createContext, useContext } from 'react';
import type { Locale } from '@/config/site';
import type { UiStrings } from '@/lib/i18n/ui-strings';
import type { BuyStrings, ImportHelp, TrustStrings } from '@/lib/i18n/trust';
import type { DateCheckStrings } from '@/lib/i18n/dates';
import type { FreeStrings, ScreenStrings } from '@/lib/screens/strings';
import type { AnalyzerStrings } from '@/lib/analyzer/strings';
import type { CheckoutStrings } from '@/lib/i18n/checkout';
import type { PaywallStrings } from '@/lib/i18n/paywall';

/**
 * Every string the interactive tools need, for one language. The page's layout
 * wraps it in the provider of its language (components/strings/<locale>.tsx), so
 * the browser downloads that language only, not the thirteen.
 */
export interface ClientStrings {
  locale: Locale;
  ui: UiStrings;
  trust: TrustStrings;
  buy: BuyStrings;
  importHelp: ImportHelp;
  dateCheck: DateCheckStrings;
  free: FreeStrings;
  screens: ScreenStrings;
  analyzer: AnalyzerStrings;
  paywall: PaywallStrings;
  checkout: CheckoutStrings;
}

export const StringsContext = createContext<ClientStrings | null>(null);

export function useStrings(): ClientStrings {
  const s = useContext(StringsContext);
  if (!s) throw new Error('useStrings: no strings provider above this component');
  return s;
}
