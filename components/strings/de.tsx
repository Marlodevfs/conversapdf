'use client';

import type { ReactNode } from 'react';
import { uiDe as ui } from '@/lib/i18n/ui-strings';
import { screensDe as screens, freeDe as free } from '@/lib/screens/strings';
import { analyzerDe as analyzer } from '@/lib/analyzer/strings';
import { buyDe as buy, importHelpDe as importHelp, trustDe as trust } from '@/lib/i18n/trust';
import { dateCheckDe as dateCheck } from '@/lib/i18n/dates';
import { paywallDe as paywall } from '@/lib/i18n/paywall';
import { checkoutDe as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'de', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsDe({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
