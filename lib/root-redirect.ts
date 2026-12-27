/**
 * "/" language redirect, run by the Cloudflare Pages Function functions/index.ts.
 * Payments need no server: see lib/pay-client.ts.
 */
import { publicLocales, defaultLocale } from '../config/site';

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
  // The answer depends on the browser language: caches must key on it, and never keep it.
  return new Response(null, {
    status: 302,
    headers: { Location: `${url.origin}/${lang}${url.search}`, Vary: 'Accept-Language', 'Cache-Control': 'private, no-store' },
  });
}
