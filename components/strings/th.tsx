'use client';

import type { ReactNode } from 'react';
import { freeTh as free, uiTh as ui } from '@/lib/i18n/th';
import { analyzerTh as analyzer, screensTh as screens } from '@/lib/tools/th';
import { buyTh as buy, importHelpTh as importHelp, trustTh as trust } from '@/lib/i18n/trust';
import { dateCheckTh as dateCheck } from '@/lib/i18n/dates';
import { paywallTh as paywall } from '@/lib/i18n/paywall';
import { checkoutTh as checkout } from '@/lib/i18n/checkout';
import { StringsContext, type ClientStrings } from './context';

const strings: ClientStrings = { locale: 'th', ui, trust, buy, importHelp, dateCheck, free, screens, analyzer, paywall, checkout };

export default function StringsTh({ children }: { children: ReactNode }) {
  return <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>;
}
