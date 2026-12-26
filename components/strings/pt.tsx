'use client';

import type { ReactNode } from 'react';
import { uiPt as ui } from '@/lib/i18n/ui-strings';
import { screensPt as screens, freePt as free } from '@/lib/screens/strings';
import { analyzerPt as analyzer } from '@/lib/analyzer/strings';
import { buyPt as buy, importHelpPt as importHelp, trustPt as trust } from '@/lib/i18n/trust';
import { dateCheckPt as dateCheck } from '@/lib/i18n/dates';
import { paywallPt as paywall } from '@/lib/i18n/paywall';
import { checkoutPt as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'pt', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsPt({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
