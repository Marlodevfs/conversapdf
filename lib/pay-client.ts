'use client';

/**
 * Polar checkout in an overlay on top of the page: no redirect, so the chat
 * the visitor loaded stays in memory while they pay (mobile Safari would
 * otherwise reload the tab and lose it). Nothing goes through a server of
 * ours: Polar's success event unlocks the file on this device.
 */
import { siteConfig } from '@/config/site';
import { regionalPriceApplies } from '@/lib/pricing';
import { trackEvent } from '@/lib/track';

/** Where the offer was clicked, for the analytics events. */
export type CheckoutKind = 'chat' | 'analyzer' | 'screenshots';

interface EmbedCheckout {
  addEventListener(type: 'success' | 'close' | 'loaded' | 'confirmed', listener: (e: Event) => void): void;
  close(): void;
}

/** The languages Polar can show its window in. Ignored by Polar while its translation is off for this shop. */
const POLAR_LOCALES = ['en', 'es', 'fr', 'de', 'it', 'pt', 'ko', 'ja', 'tr'];
function inPageLanguage(link: string): string {
  const lang = document.documentElement.lang;
  if (!POLAR_LOCALES.includes(lang)) return link;
  const url = new URL(link);
  url.searchParams.set('locale', lang);
  return url.toString();
}

/**
 * Polar's pinned embed script, added on the click to pay: before that, the
 * visitor's address is not sent to the CDN. Gives up after 8 seconds.
 */
function loadPolarScript(): Promise<void> {
  return new Promise((done) => {
    const { src, integrity } = siteConfig.polarEmbedScript;
    if (document.querySelector(`script[src="${src}"]`)) return done();
    const el = document.createElement('script');
    const timer = setTimeout(done, 8000);
    el.src = src;
    el.integrity = integrity;
    el.crossOrigin = 'anonymous';
    el.onload = () => (clearTimeout(timer), done());
    el.onerror = () => (clearTimeout(timer), el.remove(), done());
    document.head.appendChild(el);
  });
}

/** Polar's script from the CDN when it loads; the library bundled with the site otherwise (blocked CDN). */
async function createCheckout(url: string): Promise<EmbedCheckout> {
  // The 0.1 script exposes window.Polar.EmbedCheckout; later builds window.PolarEmbedCheckout.
  await loadPolarScript();
  const w = window as any;
  const global = w.Polar?.EmbedCheckout ?? w.PolarEmbedCheckout;
  if (global?.create) return global.create(url, 'dark');
  const { PolarEmbedCheckout } = await import('@polar-sh/checkout/embed');
  return PolarEmbedCheckout.create(url, { theme: 'dark' }) as unknown as Promise<EmbedCheckout>;
}

/**
 * Opens the checkout. Resolves true once Polar reports the payment, false if
 * the visitor closes it. The caller marks the file as unlocked.
 */
export async function openCheckout(kind: CheckoutKind): Promise<boolean> {
  // A visitor shown the regional price pays it: same unlock, separate Polar product.
  const regional = regionalPriceApplies();
  trackEvent('checkout_clicked', regional ? `${kind}-regional` : kind);
  const checkout = await createCheckout(inPageLanguage(regional ? siteConfig.regional.checkoutUrl : siteConfig.checkoutUrl));
  trackEvent('checkout_opened', kind);
  return new Promise((resolve) => {
    let paid = false;
    checkout.addEventListener('success', (event) => {
      event.preventDefault(); // stay on the page instead of following the success URL
      if (paid) return;
      paid = true;
      trackEvent('checkout_completed', regional ? `${kind}-regional` : kind);
      checkout.close();
      resolve(true);
    });
    checkout.addEventListener('close', () => {
      if (!paid) {
        trackEvent('checkout_closed', kind);
        resolve(false);
      }
    });
  });
}
