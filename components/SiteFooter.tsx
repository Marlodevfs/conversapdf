import Link from 'next/link';
import Logo from '@/components/Logo';
import { locales, siteConfig, type Locale } from '@/config/site';
import { ui, type UiStrings } from '@/lib/i18n/ui';
import { guideChrome, guidesFor } from '@/lib/guides';
import { analyzer } from '@/lib/analyzer/i18n';
import { screenStrings } from '@/lib/screens/i18n';
import { statementStrings, toolsNav } from '@/lib/statement/i18n';

const contact: Record<Locale, string> = {
  es: '¿Una pregunta? Escríbenos:',
  pt: 'Alguma dúvida? Escreva para:',
  it: 'Una domanda? Scrivici:',
  fr: 'Une question ? Écrivez-nous :',
  de: 'Fragen? Schreib uns:',
  en: 'Questions? Email us:',
};

export default function SiteFooter({ locale, t }: { locale: Locale; t: UiStrings }) {
  return (
    <footer className="border-t border-sand bg-surface text-ink">
      <div className="mx-auto max-w-6xl px-5 py-14 text-sm text-ink/80">
        <div className="mb-10 flex flex-col gap-4 border-b border-sand pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-4">
            <Logo className="text-xl text-ink" />
            <Link href={`/${locale}#tool`} className="rounded-full bg-leaf px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-leaf-dark">
              {t.nav.convert}
            </Link>
          </div>
          <p className="text-base">
            <span className="text-ink/80">{contact[locale]} </span>
            <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-ink underline decoration-marker decoration-2 underline-offset-4">
              {siteConfig.contact.email}
            </a>
          </p>
        </div>
        <nav aria-label={toolsNav(locale).title} className="mb-6">
          <p className="mb-3 font-semibold text-ink">{toolsNav(locale).title}</p>
          <ul className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
            <li>
              <Link href={`/${locale}#tool`} className="inline-block py-1.5 hover:text-ink">{toolsNav(locale).chat}</Link>
            </li>
            <li>
              <Link href={`/${locale}/${statementStrings(locale).slug}`} className="inline-block py-1.5 hover:text-ink">{toolsNav(locale).statement}</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={guideChrome(locale).guidesTitle} className="mb-6">
          <p className="mb-3 font-semibold text-ink">{guideChrome(locale).guidesTitle}</p>
          <ul className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
            <li>
              <Link href={`/${locale}/${analyzer(locale).slug}`} className="inline-block py-1.5 hover:text-ink">{analyzer(locale).label}</Link>
            </li>
            <li>
              <Link href={`/${locale}/${screenStrings(locale).slug}`} className="inline-block py-1.5 hover:text-ink">{screenStrings(locale).label}</Link>
            </li>
            {guidesFor(locale).map((g) => (
              <li key={g.key}>
                <Link href={`/${locale}/${g.slug}`} className="inline-block py-1.5 hover:text-ink">{g.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
          <Link href={`/${locale}/legal`} className="inline-block py-1.5 hover:text-ink">{t.footer.legal}</Link>
          <Link href={`/${locale}/privacy`} className="inline-block py-1.5 hover:text-ink">{t.footer.privacy}</Link>
          <Link href={`/${locale}/terms`} className="inline-block py-1.5 hover:text-ink">{t.footer.terms}</Link>
          <Link href={`/${locale}/refund`} className="inline-block py-1.5 hover:text-ink">{t.footer.refund}</Link>
        </nav>
        <nav aria-label={t.footer.languages} className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
          {locales.map((l) => (
            <Link key={l} href={`/${l}`} hrefLang={l} className={l === locale ? 'font-semibold text-ink' : 'hover:text-ink'}>
              {ui(l).langName}
            </Link>
          ))}
        </nav>
        <p>{t.footer.notAffiliated}</p>
        <p className="mt-1">{t.footer.twemoji}</p>
        <p className="mt-1">© {new Date().getFullYear()} ConversaPDF</p>
      </div>
    </footer>
  );
}
