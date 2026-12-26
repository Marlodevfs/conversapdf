'use client';

import type { ReactNode } from 'react';
import { freeId as free, uiId as ui } from '@/lib/i18n/id';
import { analyzerId as analyzer, screensId as screens } from '@/lib/tools/id';
import { buyId as buy, importHelpId as importHelp, trustId as trust } from '@/lib/i18n/trust';
import { dateCheckId as dateCheck } from '@/lib/i18n/dates';
import { paywallId as paywall } from '@/lib/i18n/paywall';
import { checkoutId as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'id', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsId({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
