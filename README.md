# ConversaPDF

Convert a WhatsApp chat export (.zip with media, or .txt) into a clean PDF —
entirely in the browser. Live at https://conversapdf.com.

- **Parser** (`lib/whatsapp/parse.ts`): iOS and Android exports, every date order,
  12/24-hour clocks ("p. m." included), attachments, omitted media, deleted
  messages, system lines. Tests: `npm run test:parser`.
- **PDF** (`lib/pdf/ChatDocument.tsx`, @react-pdf/renderer): chat bubbles, day
  separators, page numbers, inline photos, emojis (self-hosted Twemoji in
  `public/emoji`), and an "evidence" edition with a cover page and the SHA-256
  fingerprint of the original file. Sample PDFs: `npm run test:pdf`.
- **Payments** (`lib/pay-client.ts`, `lib/unlocks.ts`): no server. The Polar checkout link
  (`checkoutUrl` in `config/site.ts`) opens in an overlay (Polar's embed script, pinned with SRI
  in `<head>`), so mobile Safari keeps the chat in memory. Polar's `success` event unlocks the
  file on the device, by its SHA-256: every PDF version and the full statistics. The code that
  builds a full PDF or computes the locked statistics checks the unlock itself. Free tier:
  the text PDF of any chat, and the photos up to 25 messages (`siteConfig.free`). If the payment page reloads the tab, the chat saved before
  the checkout (`lib/pending-store.ts`) comes back, and `?checkout_id=` in the URL unlocks it:
  set the Polar link's success URL to `https://conversapdf.com/?checkout_id={CHECKOUT_ID}`.
- **Analytics**: GoatCounter page views plus events listed in `lib/track.ts` (e.g. `paywall_seen`, `limit_reached`, `checkout_clicked`, `checkout_completed`), sent only after a visitor action and never with chat content.
- **CI**: `.github/workflows/ci.yml` runs typecheck, `npm test`, the build and `audit:seo` on every pull request and on `main`.
- **SEO check**: `npm run build && npm run audit:seo` verifies canonical, hreflang (reciprocal, with `x-default`), sitemap parity and internal links on the static export.
- **Analyzer** (`components/AnalyzerTool.tsx`, `lib/whatsapp/stats.ts`): totals free; the detailed statistics are free up to 25 messages, then unlocked with the PDF.
- **Guides**: SEO guides per language (`lib/guides`); LINE and KakaoTalk exports are read too (`lib/line`, `lib/kakao`), as are Instagram/Messenger (`lib/meta`). Snapchat saved chats: `lib/snapchat`.
- **Languages**: es, pt, it, fr, de, en, ja, ko, th, zh-tw, ar, id, tr (`lib/i18n`, `config/site.ts`; see `docs/LOCALES.md`). Every language has the home page, legal pages, an export guide, the free analyzer and the screenshots tool (`lib/tools` for the languages added later).

## Setup

```bash
npm install
npm run dev
```

Hosting: Cloudflare Pages, production branch `cloudflare` (static export to `out/`,
build `npm run build`; `functions/` holds only the "/" language redirect and the
security headers). Full local test: `npm run build && npx wrangler pages dev out`. The price shown on the site lives in `config/site.ts` (local currencies in `lib/pricing.ts`)
and must match the Polar product.
