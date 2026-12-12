/**
 * Polar checkout logic, platform-agnostic (used by the Cloudflare Pages
 * Functions in /functions). Plain REST, no SDK. Environment:
 *   POLAR_ACCESS_TOKEN     organization access token (checkouts:write, checkouts:read)
 *   POLAR_PRODUCT         ID of the one product: a single payment unlocks every version
 *                         (text, photos, evidence). Falls back to POLAR_PRODUCT_TEXT.
 *   POLAR_PRODUCT_TEXT / POLAR_PRODUCT_PHOTOS / POLAR_PRODUCT_PROOF   products sold before
 *                         the single price; still recognised, so earlier buyers keep access.
 *   POLAR_SERVER           optional: "sandbox" to use sandbox.polar.sh
 * Relative imports only: this file is bundled by Wrangler, not Next.js.
 */
import { siteConfig, locales, publicLocales, defaultLocale } from '../config/site';

type Edition = 'text' | 'photos' | 'proof';
export type PolarEnv = Partial<
  Record<'POLAR_ACCESS_TOKEN' | 'POLAR_PRODUCT' | 'POLAR_PRODUCT_TEXT' | 'POLAR_PRODUCT_PHOTOS' | 'POLAR_PRODUCT_PROOF' | 'POLAR_SERVER', string>
>;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

/** The product sold now: one price for every version. */
const productId = (env: PolarEnv) => env.POLAR_PRODUCT || env.POLAR_PRODUCT_TEXT || '';

/** Every product whose purchase unlocks a chat: the current one and those sold before the single price. */
const knownProducts = (env: PolarEnv) =>
  new Set([env.POLAR_PRODUCT, env.POLAR_PRODUCT_TEXT, env.POLAR_PRODUCT_PHOTOS, env.POLAR_PRODUCT_PROOF].filter(Boolean) as string[]);

/** One payment unlocks everything: the highest edition, which includes the others. */
const ALL: Edition = 'proof';

/** A failed Polar call; `status` is Polar's HTTP status. Logged, never sent to the browser. */
class PolarError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

async function polar<T = any>(env: PolarEnv, path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  if (!env.POLAR_ACCESS_TOKEN) throw new Error('POLAR_ACCESS_TOKEN is not set');
  const base = env.POLAR_SERVER === 'sandbox' ? 'https://sandbox-api.polar.sh' : 'https://api.polar.sh';
  const res = await fetch(`${base}${path}`, {
    method: init?.method || 'GET',
    headers: { Authorization: `Bearer ${env.POLAR_ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });
  if (!res.ok) throw new PolarError(res.status, `Polar API ${path} failed with ${res.status}: ${await res.text()}`);
  return (await res.json()) as T;
}

/** SHA-256 of the chat export, in hex: a purchase only unlocks that chat. */
const SHA = /^[a-f0-9]{64}$/;

/** Polar checkout IDs are UUIDs (the {CHECKOUT_ID} of the success URL). */
const CHECKOUT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET -> { payments }: whether paid downloads can work, read from the Functions' own
 * environment. The page asks at load time, so it does not depend on the variables
 * having been present when the site was built.
 */
export function handleConfig(env: PolarEnv): Response {
  return json({ payments: Boolean(env.POLAR_ACCESS_TOKEN && productId(env)) });
}

/**
 * Page to come back to when Polar sends the whole tab to the success URL: the one the
 * visitor paid from (a guide, the screenshots tool), so its tool can restore what they
 * had loaded. Only a site path ("/fr" or "/fr/some-slug"), else the home page.
 */
export function returnPath(path: unknown, lang: string): string {
  if (typeof path !== 'string') return `/${lang}`;
  const m = /^\/([a-z]{2}(?:-[a-z]{2})?)(\/[a-z0-9-]{1,80})?$/.exec(path);
  return m && (locales as readonly string[]).includes(m[1]) ? path : `/${lang}`;
}

/** POST { locale, sha, path? } -> { url, id }. One product, whatever version the visitor clicked. */
export async function handleCheckout(request: Request, env: PolarEnv): Promise<Response> {
  const { locale, sha, path } = (await request.json().catch(() => ({}))) as { locale?: string; sha?: string; path?: string };
  const product = productId(env);
  if (!product) return json({ error: 'payments are off' }, 503);
  if (typeof sha !== 'string' || !SHA.test(sha)) return json({ error: 'missing chat fingerprint' }, 400);

  // The embedded checkout only renders inside the exact origin given here.
  const header = request.headers.get('origin') || '';
  const allowed = [siteConfig.url, 'https://www.conversapdf.com'];
  const origin =
    allowed.includes(header) || /^https:\/\/([a-z0-9-]+\.)?conversapdf\.pages\.dev$/.test(header) || /^http:\/\/localhost(:\d{1,5})?$/.test(header) ? header : siteConfig.url;
  const lang = typeof locale === 'string' && (locales as readonly string[]).includes(locale.toLowerCase()) ? locale.toLowerCase() : defaultLocale;
  try {
    const checkout = await polar<{ id: string; url: string }>(env, '/v1/checkouts/', {
      method: 'POST',
      body: {
        products: [product],
        success_url: `${origin}${returnPath(path, lang)}?checkout_id={CHECKOUT_ID}`,
        embed_origin: origin,
        // A code field sends people off to look for one; there are no public codes.
        allow_discount_codes: false,
        metadata: { locale: lang, sha },
      },
    });
    return json({ url: checkout.url, id: checkout.id });
  } catch (e) {
    console.error('[checkout]', e);
    return json({ error: 'checkout failed' }, 502);
  }
}

/**
 * GET ?checkout_id=...&sha=... -> { ok, edition }; edition is always "proof", which includes the others. Polar marks a checkout
 * "confirmed" while the payment is processed, then "succeeded": wait a few
 * seconds for it. A purchase only unlocks the chat it was bought for: the
 * fingerprint stored in the checkout metadata must match.
 */
export async function handleVerify(request: Request, env: PolarEnv): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const id = params.get('checkout_id') || '';
  const sha = params.get('sha') || '';
  // Checked before any call to Polar; the answers carry a code, never a message from Polar or a stack.
  if (!CHECKOUT_ID.test(id)) return json({ ok: false, error: 'bad_checkout_id' }, 400);
  if (!SHA.test(sha)) return json({ ok: false, error: 'bad_sha' }, 400);
  const known = knownProducts(env);
  try {
    for (let attempt = 0; attempt < 8; attempt++) {
      const c = await polar<any>(env, `/v1/checkouts/${encodeURIComponent(id)}`);
      if (c?.status === 'succeeded') {
        if (c.metadata?.sha !== sha) return json({ ok: false, status: 'other_chat' }, 403);
        const pid = c.product_id || c.product?.id;
        return known.has(pid) ? json({ ok: true, edition: ALL }) : json({ ok: false }, 402);
      }
      if (c?.status !== 'confirmed') return json({ ok: false, status: c?.status }, 402);
      await new Promise((r) => setTimeout(r, 1500));
    }
    return json({ ok: false, status: 'pending' }, 202);
  } catch (e) {
    // Polar answers 404 for an unknown checkout, and for one of another organization.
    if (e instanceof PolarError && (e.status === 404 || e.status === 422)) return json({ ok: false, error: 'not_found' }, 404);
    console.error('[verify]', e);
    return json({ ok: false, error: 'unavailable' }, 502);
  }
}

/** Browser language tag ("zh-TW", "ja-JP", "pt-BR") -> a site locale, or null. */
export function matchLocale(tag: string): string | null {
  const t = tag.trim().toLowerCase();
  if ((publicLocales as readonly string[]).includes(t)) return t;
  // Traditional Chinese regions all read /zh-tw/; Simplified Chinese is not offered.
  if (/^zh-(tw|hk|mo|hant)/.test(t)) return 'zh-tw';
  const base = t.split('-')[0];
  return (publicLocales as readonly string[]).includes(base) ? base : null;
}

/** "/" -> browser language (any site locale), English otherwise. */
export function handleRoot(request: Request): Response {
  const url = new URL(request.url);
  const header = request.headers.get('accept-language') || '';
  const lang =
    header
      .split(',')
      .map((p) => {
        const [tag, q] = p.trim().split(';q=');
        return { lang: matchLocale(tag), q: q ? Number(q) : 1 };
      })
      .filter((t) => t.lang && t.q > 0)
      .sort((a, b) => b.q - a.q)[0]?.lang || defaultLocale;
  return Response.redirect(`${url.origin}/${lang}${url.search}`, 302);
}
