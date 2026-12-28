import '../globals.css';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { googleHiddenLocales, htmlDir, isHidden, isLocale, localeInfo, locales, noGoogle, publicLocales, siteConfig } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { trust } from '@/lib/i18n/trust';
import Logo from '@/components/Logo';
import SiteFooter from '@/components/SiteFooter';
import LanguageMenu from '@/components/LanguageMenu';
import MobileMenu from '@/components/MobileMenu';
import LanguageSuggestion from '@/components/LanguageSuggestion';
import { langSuggest } from '@/lib/i18n/suggest';
import { guideChrome } from '@/lib/guides';
import Strings from '@/components/strings';

/**
 * The Latin file of the page font, preloaded: arriving after the first paint it
 * rewrapped the quote and pushed the page down. Other scripts: app/globals.css.
 */
const bricolage = localFont({
  src: '../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-bricolage',
  adjustFontFallback: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: '#f6f3eb', width: 'device-width', initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    robots: isHidden(locale)
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : googleHiddenLocales.includes(locale)
      ? noGoogle
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui(locale);
  return (
    <html lang={localeInfo[locale].hreflang} dir={htmlDir(locale)} className={bricolage.variable} suppressHydrationWarning>
      <head>
        {/* Polar's checkout overlay (lib/pay-client.ts), pinned with its SRI hash. */}
        <script src={siteConfig.polarEmbedScript.src} integrity={siteConfig.polarEmbedScript.integrity} crossOrigin="anonymous" defer data-auto-init />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-leaf focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {trust[locale].a11y.skip}
        </a>
                <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
            <Link href={`/${locale}`} aria-label="ConversaPDF">
              <Logo className="text-lg sm:text-xl" />
            </Link>
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-7">
              <nav aria-label={trust[locale].a11y.mainNav} className="hidden gap-7 text-[15px] font-medium text-ink/80 lg:flex">
                <a href={`/${locale}#how`} className="hover:text-ink">{t.nav.how}</a>
                <a href={`/${locale}#pricing`} className="hover:text-ink">{t.nav.pricing}</a>
                <a href={`/${locale}#faq`} className="hover:text-ink">{t.nav.faq}</a>
              </nav>
              <a href={`/${locale}#tool`} className="hidden min-h-11 items-center whitespace-nowrap rounded-md border border-ink px-4 text-[15px] font-semibold text-ink hover:border-ink sm:inline-flex">
                {t.nav.convert}
              </a>
              <MobileMenu
                label={trust[locale].a11y.menu}
                items={[
                  { href: `/${locale}#tool`, label: t.nav.convert, primary: true },
                  { href: `/${locale}#how`, label: t.nav.how },
                  { href: `/${locale}#pricing`, label: t.nav.pricing },
                  { href: `/${locale}#guides`, label: guideChrome(locale).guidesTitle },
                  { href: `/${locale}#faq`, label: t.nav.faq },
                ]}
              />
              <LanguageMenu current={locale} label={t.footer.languages} langs={publicLocales.map((l) => ({ code: l, hreflang: localeInfo[l].hreflang, name: ui(l).langName }))} />
            </div>
          </div>
        </header>
        <main id="main" className="relative z-0 overflow-x-clip">
          <Strings locale={locale}>{children}</Strings>
        </main>
        <SiteFooter locale={locale} t={t} />
        {!isHidden(locale) && (
          <LanguageSuggestion
            current={locale}
            options={publicLocales.map((l) => ({ code: l, hreflang: localeInfo[l].hreflang, ...langSuggest[l] }))}
          />
        )}
        {siteConfig.goatcounter && (
          <Script
            data-goatcounter={`https://${siteConfig.goatcounter}.goatcounter.com/count`}
            // Versioned file with its published hash: the browser refuses it if it ever changes.
            src="https://gc.zgo.at/count.v4.js"
            integrity="sha384-nRw6qfbWyJha9LhsOtSb2YJDyZdKvvCFh0fJYlkquSFjUxp9FVNugbfy8q1jdxI+"
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
