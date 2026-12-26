'use client';

import type { ReactNode } from 'react';
import { freeKo as free, uiKo as ui } from '@/lib/i18n/ko';
import { analyzerKo as analyzer, screensKo as screens } from '@/lib/tools/ko';
import { buyKo as buy, importHelpKo as importHelp, trustKo as trust } from '@/lib/i18n/trust';
import { dateCheckKo as dateCheck } from '@/lib/i18n/dates';
import { paywallKo as paywall } from '@/lib/i18n/paywall';
import { checkoutKo as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'ko', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsKo({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
