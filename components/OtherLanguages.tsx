import Link from 'next/link';
import { localeInfo, publicLocales, type Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { trust } from '@/lib/i18n/trust';

/**
 * The same page in the other languages, as plain links (they work without
 * JavaScript and give crawlers a path between the translations, on top of the
 * hreflang tags). `path` is the same function the page's hreflang uses, so a
 * language that does not have the page is simply not listed.
 */
export default function OtherLanguages({ locale, path }: { locale: Locale; path: (l: Locale) => string | null }) {
  const others = publicLocales.filter((l) => l !== locale && path(l) != null);
  if (others.length === 0) return null;
  return (
    <nav aria-label={trust[locale].otherLanguages} className="mx-auto max-w-3xl px-5 py-8">
      <h2 className="mb-3 text-base font-semibold text-ink/80">{trust[locale].otherLanguages}</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {others.map((l) => (
          <li key={l}>
            <Link href={path(l)!} hrefLang={localeInfo[l].hreflang} lang={localeInfo[l].hreflang} className="inline-block py-1.5 font-medium text-leaf underline underline-offset-4 hover:text-leaf-dark">
              {ui(l).langName}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
