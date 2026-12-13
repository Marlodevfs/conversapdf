'use client';

import type { ReactNode } from 'react';
import { uiIt as ui } from '@/lib/i18n/ui-strings';
import { screensIt as screens, freeIt as free } from '@/lib/screens/strings';
import { analyzerIt as analyzer } from '@/lib/analyzer/strings';
import { buyIt as buy, importHelpIt as importHelp, trustIt as trust } from '@/lib/i18n/trust';
import { dateCheckIt as dateCheck } from '@/lib/i18n/dates';
import { paywallIt as paywall } from '@/lib/i18n/paywall';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'it', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall };

export default function StringsIt({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
