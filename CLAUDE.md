# ConversaPDF

Turns exported chats (WhatsApp, LINE, KakaoTalk, Instagram, Messenger, screenshots) into PDFs, live at https://conversapdf.com. Everything runs in the browser: no upload, no account, no cookies.

## Working with the owner

- Answer in French, in plain words.
- Production branch: `cloudflare`. Every merge into it deploys the live site, so ask before merging, every time.
- Work on a `claude/...` branch and open a PR to `cloudflare`.
- The owner is often near their usage limits: group the work, skip heavy checks for small changes, and don't reread files you already know.

## Stack

- Next.js 15 App Router, `output: 'export'`, hosted on Cloudflare Pages. `functions/` holds the middleware (security headers) and the `/` redirect; `public/_headers` covers static files.
- 13 locales (`config/site.ts`), `/ar` is RTL. UI strings: `lib/i18n/`; guides: `lib/guides/` (short answers in `lib/guides/answers.ts`).
- Payment: Polar overlay checkout, client-only. One price, 4.99 €. Unlocks are kept in localStorage `cpdf-unlocks`. The analyzer's statistics and the text PDF are free at any length (site name in the PDF footer); photos are free up to 100 messages, then paid with the Evidence edition.
- Analytics: GoatCounter events through `lib/track.ts` (`name-detail`), never with personal data.
- IndexNow: `.github/workflows/indexnow.yml` pings Bing after each push to `cloudflare`.

## Checks before a PR

`npx tsc --noEmit`, `npm test`, `npm run build`, `npm run audit:seo`. CI runs the same.

## Rules that must hold

- No file or chat content ever leaves the browser.
- No account and no cookies.
- Keep the JSON-LD (Organization, WebApplication, HowTo, FAQPage), keyboard access and the `<details>` FAQ accordions.
- No React Suspense boundary around page content: it made React move the page into a hidden block (CLS 0.91). See `components/strings/index.tsx`.
