# Languages: adding one and publishing it

## Hidden languages
`hiddenLocales` in `config/site.ts` lists languages whose pages are built but not published: no sitemap entry, no hreflang, no language menu or footer link, and `noindex, nofollow`. `npm run test:locales` checks nothing leaks.

To publish a language: have a native speaker review it (checklist below), remove it from `hiddenLocales`, run `npm test` and `npm run build`.

## Current state
| Language | Status | Scope |
|---|---|---|
| ja | hidden, draft, not reviewed | home, legal pages, LINE export guide (guides only) |

## Review checklist (ja)
- Politeness register (です・ます) and natural phrasing on the home page, FAQ, plans and legal pages.
- LINE menu names in the guide (`≡` → その他 → トーク履歴を送信 → テキストで送信) against the current LINE app, iPhone and Android.
- Legal: Japanese e-commerce rules (特定商取引法に基づく表記) need the seller's name, address and contact; `siteConfig.legal` fields are still empty. Prices are shown in EUR.
- Trademark wording for LINE (owner name) and Meta products.
- Search wording (e.g. "LINE トーク PDF 保存") for titles and descriptions.
- Real LINE exports: the parser (`lib/line/parse.ts`) was only tested on synthetic files.
- Not yet done for ja: OG image (falls back to English, no CJK font), web font for the site itself (system font stack), analyzer and screenshot tools (not offered).
