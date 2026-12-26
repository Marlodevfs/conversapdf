'use client';

import type { ReactNode } from 'react';
import { uiEn as ui } from '@/lib/i18n/ui-strings';
import { screensEn as screens, freeEn as free } from '@/lib/screens/strings';
import { analyzerEn as analyzer } from '@/lib/analyzer/strings';
import { buyEn as buy, importHelpEn as importHelp, trustEn as trust } from '@/lib/i18n/trust';
import { dateCheckEn as dateCheck } from '@/lib/i18n/dates';
import { paywallEn as paywall } from '@/lib/i18n/paywall';
import { checkoutEn as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'en', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsEn({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
