'use client';

import type { ReactNode } from 'react';
import { uiFr as ui } from '@/lib/i18n/ui-strings';
import { screensFr as screens, freeFr as free } from '@/lib/screens/strings';
import { analyzerFr as analyzer } from '@/lib/analyzer/strings';
import { buyFr as buy, importHelpFr as importHelp, trustFr as trust } from '@/lib/i18n/trust';
import { dateCheckFr as dateCheck } from '@/lib/i18n/dates';
import { paywallFr as paywall } from '@/lib/i18n/paywall';
import { checkoutFr as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'fr', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsFr({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
