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
- **Payments**: Polar embedded checkout, one-time products (text / photos / proof).
  Cloudflare Pages Functions (`functions/api/checkout.ts`, `functions/api/verify.ts`,
  logic in `lib/polar-core.ts`) create the session and confirm it is paid. A paid
  unlock is remembered per conversation (SHA-256) on the device. Without Polar
  keys, local dev simulates the purchase and production hides paid downloads. The page
  asks `/api/config` (the Functions' own environment) whether paid downloads are on, so
  it does not depend on the variables existing at build time.
- **Analytics**: GoatCounter page views plus three events (`lib/track.ts`), sent only after a visitor action and never with chat content: `pdf_generated` (title: edition), `limit_reached` (messages | screenshots), `export_blocked` (payment | error).
- **CI**: `.github/workflows/ci.yml` runs typecheck, `npm test`, the build and `audit:seo` on every pull request and on `main`.
- **SEO check**: `npm run build && npm run audit:seo` verifies canonical, hreflang (reciprocal, with `x-default`), sitemap parity and internal links on the static export.
- **Free analyzer** (`components/AnalyzerTool.tsx`, `lib/whatsapp/stats.ts`). An "Export to PDF" button under the stats drives the converter preloaded with the same chat (same free limit, checkout and `limit_reached` event as the home page). The parsed chat is kept on the device for the tab (`lib/chat-session.ts`, IndexedDB, 2 h) so a reload, a payment page or the home page never asks for the file again.
- **Guides**: SEO guides per language (`lib/guides`); LINE and KakaoTalk exports are read too (`lib/line`, `lib/kakao`), as are Instagram/Messenger (`lib/meta`).
- **Languages**: es, pt, it, fr, de, en, ja, ko, th, zh-tw, ar, id, tr (`lib/i18n`, `config/site.ts`; see `docs/LOCALES.md`). Every language has the home page, legal pages, an export guide, the free analyzer and the screenshots tool (`lib/tools` for the languages added later).

## Setup

```bash
npm install
cp .env.example .env.local   # fill in Polar values
npm run dev
```

Hosting: Cloudflare Pages, production branch `cloudflare` (static export to `out/`,
build `npm run build`, Functions in `functions/`). Set the Polar variables in the
Pages project. Full local test with the Functions: `npm run build && npx wrangler
pages dev out`. Prices shown on the site live in `config/site.ts` and must match
the Polar prices.
