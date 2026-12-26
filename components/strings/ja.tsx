'use client';

import type { ReactNode } from 'react';
import { freeJa as free, uiJa as ui } from '@/lib/i18n/ja';
import { analyzerJa as analyzer, screensJa as screens } from '@/lib/tools/ja';
import { buyJa as buy, importHelpJa as importHelp, trustJa as trust } from '@/lib/i18n/trust';
import { dateCheckJa as dateCheck } from '@/lib/i18n/dates';
import { paywallJa as paywall } from '@/lib/i18n/paywall';
import { checkoutJa as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'ja', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsJa({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
