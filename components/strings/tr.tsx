'use client';

import type { ReactNode } from 'react';
import { freeTr as free, uiTr as ui } from '@/lib/i18n/tr';
import { analyzerTr as analyzer, screensTr as screens } from '@/lib/tools/tr';
import { buyTr as buy, importHelpTr as importHelp, trustTr as trust } from '@/lib/i18n/trust';
import { dateCheckTr as dateCheck } from '@/lib/i18n/dates';
import { paywallTr as paywall } from '@/lib/i18n/paywall';
import { checkoutTr as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'tr', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsTr({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
