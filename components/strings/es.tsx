'use client';

import type { ReactNode } from 'react';
import { uiEs as ui } from '@/lib/i18n/ui-strings';
import { screensEs as screens, freeEs as free } from '@/lib/screens/strings';
import { analyzerEs as analyzer } from '@/lib/analyzer/strings';
import { buyEs as buy, importHelpEs as importHelp, trustEs as trust } from '@/lib/i18n/trust';
import { dateCheckEs as dateCheck } from '@/lib/i18n/dates';
import { paywallEs as paywall } from '@/lib/i18n/paywall';
import { checkoutEs as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'es', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsEs({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
