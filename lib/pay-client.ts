'use client';

/**
 * Polar embedded checkout (an overlay on top of the page, so the chat the
 * user loaded stays in memory while they pay).
 */
import { useEffect, useState } from 'react';
import type { Edition } from '@/lib/pdf/ChatDocument';
import { trackEvent } from '@/lib/track';

/** Build-time guess, used until the server answers (and when it cannot be reached, e.g. `next dev`). */
export const PAYMENTS_ENABLED = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === '1';

/**
 * Whether paid downloads are on. The Functions' environment is the source of
 * truth (/api/config): a site built before the Polar variables were set still
 * sells once they are, and a site with no keys never offers a checkout that fails.
 */
export function usePaymentsEnabled(): boolean {
  const [on, setOn] = useState(PAYMENTS_ENABLED);
  useEffect(() => {
    let alive = true;
    fetch('/api/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (alive && typeof j?.payments === 'boolean') setOn(j.payments);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return on;
}

/**
 * Opens the checkout and resolves with the checkout id once paid,
 * or null if the buyer closes it. In local development without Polar
 * keys, the purchase is simulated.
 */
export async function buyEdition(edition: Edition, locale: string, sha: string): Promise<string | null> {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ edition, locale, sha, path: window.location.pathname.replace(/\.html$/, '').replace(/\/$/, '') }),
  });
  if (!res.ok) {
    if (process.env.NODE_ENV !== 'production') return `demo_${edition}`;
    throw new Error('checkout failed');
  }
  const { url, id } = (await res.json()) as { url: string; id: string };
  const { PolarEmbedCheckout } = await import('@polar-sh/checkout/embed');
  const checkout = await PolarEmbedCheckout.create(url, { theme: 'light' });
  trackEvent('checkout_opened', edition);
  return new Promise((resolve) => {
    let paid = false;
    checkout.addEventListener('success', (event) => {
      event.preventDefault(); // stay on the page instead of following the success URL
      paid = true;
      trackEvent('checkout_paid', edition);
      checkout.close();
      resolve(id);
    });
    checkout.addEventListener('close', () => {
      if (!paid) {
        trackEvent('checkout_closed', edition);
        resolve(null);
      }
    });
  });
}

/** Confirms the purchase with the server, for this chat only (its SHA-256). */
export async function verifyPurchase(checkoutId: string, sha: string): Promise<Edition | null> {
  if (process.env.NODE_ENV !== 'production' && checkoutId.startsWith('demo_')) {
    return (checkoutId.slice(5) || 'proof') as Edition;
  }
  // The server already waits a while for Polar; if the payment is still processing,
  // ask again after 0.5 s, then 1 s, then 2 s.
  const pauses = [500, 1000, 2000];
  for (let attempt = 0; attempt <= pauses.length; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, pauses[attempt - 1]));
    const res = await fetch(`/api/verify?checkout_id=${encodeURIComponent(checkoutId)}&sha=${encodeURIComponent(sha)}`);
    if (res.status === 202) continue; // still processing
    if (!res.ok) return null;
    const json = await res.json();
    return json?.ok ? (json.edition as Edition) : null;
  }
  return null;
}
