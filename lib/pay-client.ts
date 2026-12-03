'use client';

/**
 * Polar embedded checkout (an overlay on top of the page, so the chat the
 * user loaded stays in memory while they pay).
 */
import type { Edition } from '@/lib/pdf/ChatDocument';

export const PAYMENTS_ENABLED = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === '1';

export type PayEdition = Edition | 'statement';

/**
 * Opens the checkout and resolves with the checkout id once paid,
 * or null if the buyer closes it. In local development without Polar
 * keys, the purchase is simulated.
 */
export async function buyEdition(edition: PayEdition, locale: string, sha: string): Promise<string | null> {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ edition, locale, sha }),
  });
  if (!res.ok) {
    if (process.env.NODE_ENV !== 'production') return `demo_${edition}`;
    throw new Error('checkout failed');
  }
  const { url, id } = (await res.json()) as { url: string; id: string };
  const { PolarEmbedCheckout } = await import('@polar-sh/checkout/embed');
  const checkout = await PolarEmbedCheckout.create(url, { theme: 'light' });
  return new Promise((resolve) => {
    let paid = false;
    checkout.addEventListener('success', (event) => {
      event.preventDefault(); // stay on the page instead of following the success URL
      paid = true;
      checkout.close();
      resolve(id);
    });
    checkout.addEventListener('close', () => {
      if (!paid) resolve(null);
    });
  });
}

/** Same, for the bank statement export: true when this checkout paid for that statement. */
export async function verifyStatementPurchase(checkoutId: string, sha: string): Promise<boolean> {
  return (await verifyAny(checkoutId, sha)) === 'statement';
}

/** Confirms the purchase with the server, for this chat only (its SHA-256). */
export async function verifyPurchase(checkoutId: string, sha: string): Promise<Edition | null> {
  const e = await verifyAny(checkoutId, sha);
  return e === 'statement' ? null : e;
}

async function verifyAny(checkoutId: string, sha: string): Promise<PayEdition | null> {
  if (process.env.NODE_ENV !== 'production' && checkoutId.startsWith('demo_')) {
    return (checkoutId.slice(5) || 'proof') as PayEdition;
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(`/api/verify?checkout_id=${encodeURIComponent(checkoutId)}&sha=${encodeURIComponent(sha)}`);
    if (res.status === 202) continue; // still processing
    if (!res.ok) return null;
    const json = await res.json();
    return json?.ok ? (json.edition as PayEdition) : null;
  }
  return null;
}
