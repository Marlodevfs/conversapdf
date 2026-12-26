'use client';

import type { ReactNode } from 'react';
import { freeZhTw as free, uiZhTw as ui } from '@/lib/i18n/zhtw';
import { analyzerZhTw as analyzer, screensZhTw as screens } from '@/lib/tools/zhtw';
import { buyZhTw as buy, importHelpZhTw as importHelp, trustZhTw as trust } from '@/lib/i18n/trust';
import { dateCheckZhTw as dateCheck } from '@/lib/i18n/dates';
import { paywallZhTw as paywall } from '@/lib/i18n/paywall';
import { checkoutZhTw as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'zh-tw', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsZhTw({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
