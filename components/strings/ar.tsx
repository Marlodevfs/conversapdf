'use client';

import type { ReactNode } from 'react';
import { freeAr as free, uiAr as ui } from '@/lib/i18n/ar';
import { analyzerAr as analyzer, screensAr as screens } from '@/lib/tools/ar';
import { buyAr as buy, importHelpAr as importHelp, trustAr as trust } from '@/lib/i18n/trust';
import { dateCheckAr as dateCheck } from '@/lib/i18n/dates';
import { paywallAr as paywall } from '@/lib/i18n/paywall';
import { checkoutAr as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'ar', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsAr({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
