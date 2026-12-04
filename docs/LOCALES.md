# Languages: adding one and publishing it

## Hidden languages
`hiddenLocales` in `config/site.ts` lists languages whose pages are built but not published: no sitemap entry, no hreflang, no language menu or footer link, and `noindex, nofollow`. `npm run test:locales` checks nothing leaks.

To publish a language: have a native speaker review it (checklist below), remove it from `hiddenLocales`, run `npm test` and `npm run build`.

## Current state
All languages below were unhidden on the owner's decision, before any native review: the checklists still apply and corrections should be made as natives report them. To hide one again, add its code to `hiddenLocales`.

| Language | Status | Scope |
|---|---|---|
| ja | published, not reviewed | home, legal pages, LINE export guide, analyzer, screenshots tool |
| ko | published, not reviewed | home, legal pages, KakaoTalk export guide, analyzer, screenshots tool |
| th | published, not reviewed | home, legal pages, LINE export guide, analyzer, screenshots tool |
| zh-tw | published, not reviewed | home, legal pages, LINE export guide, analyzer, screenshots tool |
| ar | published, not reviewed | home, legal pages, WhatsApp export guide, analyzer, screenshots tool, right-to-left |
| id | published, not reviewed | home, legal pages, WhatsApp export guide, analyzer, screenshots tool |
| tr | published, not reviewed | home, legal pages, WhatsApp export guide, analyzer, screenshots tool |

## Review checklist (ja)
- Politeness register (です・ます) and natural phrasing on the home page, FAQ, plans and legal pages.
- LINE menu names in the guide (`≡` → その他 → トーク履歴を送信 → テキストで送信) against the current LINE app, iPhone and Android.
- Legal: Japanese e-commerce rules (特定商取引法に基づく表記) need the seller's name, address and contact; `siteConfig.legal` fields are still empty. Prices are shown in EUR.
- Trademark wording for LINE (owner name) and Meta products.
- Search wording (e.g. "LINE トーク PDF 保存") for titles and descriptions.
- Real LINE exports: the parser (`lib/line/parse.ts`) was only tested on synthetic files.

## Review checklist (ko)
- Politeness level (해요체/합쇼체) and natural phrasing on the home page, FAQ, plans and legal pages.
- KakaoTalk menu names in the guide (메뉴 ≡ → 설정 ⚙ → 대화 내용 내보내기 → 텍스트 메시지만 보내기) against the current app, iPhone, Android and PC; the .csv export path is not described because it is unconfirmed.
- Legal: Korean e-commerce notice (통신판매업 신고, 사업자 정보) needs the seller's details; `siteConfig.legal` is empty. Prices are shown in EUR.
- Trademark wording for Kakao, LINE and Meta products.
- Search wording (e.g. "카카오톡 대화 PDF 저장") for titles and descriptions.
- Real KakaoTalk exports: the parser (`lib/kakao/parse.ts`) was only tested on synthetic files.

## Review checklist (th)
- Register and natural phrasing (polite particles, word choice) on the home page, FAQ, plans and legal pages; Thai has no spaces between words, so check line breaks in the PDF.
- LINE menu names in the guide (≡ → อื่น ๆ → ส่งประวัติแชท → ส่งเป็นข้อความ) against the Thai LINE app.
- PDF dates use the Gregorian calendar (`th-TH-u-ca-gregory`) to match the dates in the chat; decide whether Buddhist-era years (พ.ศ.) are preferred. The parser already reads พ.ศ. years in LINE files.
- Legal: Thai consumer/e-commerce notice requirements (seller identity); `siteConfig.legal` is empty. Prices are shown in EUR (Thai readers may expect THB).
- Trademark wording; search wording (e.g. "บันทึกแชท LINE เป็น PDF").

## Review checklist (zh-tw, ar, id, tr)
- Natural phrasing and register on the home page, FAQ, plans and legal pages (zh-tw: Taiwan usage; ar: Modern Standard Arabic).
- Menu names in the guides against the current apps: LINE Taiwan (≡ → 其他設定 → 傳送聊天記錄 → 以文字檔傳送) and WhatsApp in Arabic, Indonesian and Turkish.
- ar: right-to-left layout of the page and of the PDF; the price chip ("من € 4.99") mixes a number and a currency sign inside RTL text, check it reads correctly. PDF dates use the Gregorian calendar with Latin digits (`ar-u-ca-gregory-nu-latn`).
- Legal notices for each country (seller identity); `siteConfig.legal` is empty. Prices are shown in EUR (readers may expect TWD, IDR, TRY, or a Gulf currency).
- Trademark wording; search wording for titles and descriptions.
- The WhatsApp reader got best-effort support for these phone layouts (Arabic-Indic digits and ص/م, 上午/下午, 오전/오후, Korean "2024. 3. 15." dates, localized "media omitted / deleted / encrypted" lines). It is tested on synthetic lines only: check against real exports.
- The Arabic share image shows the English title (satori does not shape right-to-left text). zh-tw has a Noto share image; the page itself uses system fonts.

## Free-limit and timestamp wording
`lib/i18n/trust.ts` holds the short statements shown next to the drop zone (free limits, "every message keeps its date and time", the over-limit notice, "this page in other languages"). Every language has them; ja, ko, th, zh-tw, ar, id and tr are unreviewed like the rest of those languages. If prices or free limits change in `config/site.ts`, the numbers follow; the wording does not need to change.

## Analyzer and screenshots tool (all languages)
Texts: `lib/tools/<lang>.ts` (one file per language added after the original six; the original six live in `lib/analyzer/i18n.ts` and `lib/screens/i18n.ts`). Review them like the rest of the language, plus:
- Prices written inside the FAQ come from `lib/pricing.ts` (`formatPrice`), so they follow the page currency; check they read naturally.
- The screenshot PDF takes its labels and dates from the page language. ja/ko/zh-tw/th/ar need their Noto font: `npm run test:pdf` renders one PDF per language into `scripts/output/` (`screenshots-<lang>.pdf`), look at them.
- Word counts for ja, zh-tw and th use the browser's word segmenter (`lib/whatsapp/stats.ts`): they are estimates, and the analyzer FAQ says so.
- ar: the screenshot PDF cover is laid out right to left; numeric dates lose their right-to-left marks so the digits stay in order.
- Slugs are Latin transliterations (`line-talk-bunseki`, `kakaotalk-daehwa-bunseok`...): change them in the language file if a native prefers others (the sitemap and hreflang follow).
