import PriceText from '@/components/PriceText';
import type { Metadata } from 'next';
import { answerLabel, guideAnswer } from '@/lib/guides/answers';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { notFound } from 'next/navigation';
import { hasFeature, isLocale, locales, noGoogle, siteConfig, type Locale } from '@/config/site';
import { analyzerPath, guidePath, screensPath } from '@/lib/pages';
import { pageAlternates } from '@/lib/alternates';
import { legalPage, legalSlugs, legalUpdated, privacyLinks, type LegalSlug } from '@/lib/i18n/legal';
import { guideBySlug, guideChrome, guidesFor, type Guide } from '@/lib/guides';
import { intlLocale } from '@/lib/i18n/pdf';
import { priceValue, quotePrice } from '@/lib/pricing';
import { buy } from '@/lib/i18n/trust';
import { ui } from '@/lib/i18n/ui';
import ConverterTool from '@/components/ConverterTool';
import SampleProofLink from '@/components/SampleProofLink';
import AnalyzerTool from '@/components/AnalyzerTool';
import { analyzer, type AnalyzerStrings } from '@/lib/analyzer/i18n';
import ScreenshotTool from '@/components/ScreenshotTool';
import OtherLanguages from '@/components/OtherLanguages';
import { trust } from '@/lib/i18n/trust';
import { screenStrings } from '@/lib/screens/i18n';
import { viewerStrings } from '@/lib/i18n/viewer';
import { contentUpdated, organization, sitePublished, updatedLabel, stepName } from '@/lib/seo';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    ...legalSlugs.map((slug) => ({ locale, slug })),
    ...guidesFor(locale).map((g) => ({ locale, slug: g.slug })),
    ...(hasFeature(locale, 'analyzer') ? [{ locale, slug: analyzer(locale).slug }] : []),
    ...(hasFeature(locale, 'screens') ? [{ locale, slug: screenStrings(locale).slug }] : []),
  ]);
}

// Adds the brand to a page title when it is missing and the whole still fits in a search result.
const withBrand = (t: string) => (t.includes('ConversaPDF') || t.length + 14 > 62 ? t : `${t} | ConversaPDF`);

const isLegal = (s: string): s is LegalSlug => (legalSlugs as readonly string[]).includes(s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  if (isLegal(slug)) {
    const page = legalPage(locale, slug);
    let first = page.sections[0]?.p[0] || page.title;
    // A one-word first paragraph (the legal notice starts with the publisher's name) makes a useless description.
    if (first.length < 50) first = `${page.title} · ConversaPDF · ${page.sections.map((x) => x.h).join(', ')}`;
    return {
      title: `${page.title} | ConversaPDF`,
      robots: noGoogle,
      description: first.length > 155 ? `${first.slice(0, 152).replace(/\s+\S*$/, '')}…` : first,
      // Legal pages are kept out of Google in every language, so they carry no hreflang.
      alternates: { canonical: `${siteConfig.url}/${locale}/${slug}` },
    };
  }
  if (hasFeature(locale, 'analyzer') && slug === analyzer(locale).slug) {
    const a = analyzer(locale);
    const languages = pageAlternates(locale, analyzerPath);
    const url = `${siteConfig.url}/${locale}/${a.slug}`;
    const image = `${siteConfig.url}/${locale}/opengraph-image`;
    return {
      title: { absolute: withBrand(a.metaTitle) },
      description: a.metaDescription,
      alternates: { canonical: url, languages },
      openGraph: { title: a.metaTitle, description: a.metaDescription, url, siteName: siteConfig.name, locale: intlLocale[locale].replace('-', '_'), type: 'website', images: [{ url: image, width: 1200, height: 630 }] },
      twitter: { card: 'summary_large_image', title: a.metaTitle, description: a.metaDescription },
    };
  }
  if (hasFeature(locale, 'screens') && slug === screenStrings(locale).slug) {
    const a = screenStrings(locale);
    const languages = pageAlternates(locale, screensPath);
    const url = `${siteConfig.url}/${locale}/${a.slug}`;
    const image = `${siteConfig.url}/${locale}/opengraph-image`;
    return {
      title: { absolute: withBrand(a.metaTitle) },
      description: a.metaDescription,
      alternates: { canonical: url, languages },
      openGraph: { title: a.metaTitle, description: a.metaDescription, url, siteName: siteConfig.name, locale: intlLocale[locale].replace('-', '_'), type: 'website', images: [{ url: image, width: 1200, height: 630 }] },
      twitter: { card: 'summary_large_image', title: a.metaTitle, description: a.metaDescription },
    };
  }
  const g = guideBySlug(locale, slug);
  if (!g) return {};
  const languages = pageAlternates(locale, (l) => guidePath(l, g.key));
  const url = `${siteConfig.url}/${locale}/${g.slug}`;
  return {
    title: { absolute: withBrand(g.metaTitle) },
    description: g.metaDescription,
    alternates: { canonical: url, languages },
    openGraph: {
      title: g.metaTitle,
      description: g.metaDescription,
      url,
      siteName: siteConfig.name,
      locale: intlLocale[locale].replace('-', '_'),
      type: 'article',
      images: [{ url: `${siteConfig.url}/${locale}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: g.metaTitle, description: g.metaDescription },
  };
}

export default async function SlugPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (isLegal(slug)) return <LegalArticle locale={locale} slug={slug} />;
  if (hasFeature(locale, 'analyzer') && slug === analyzer(locale).slug) return <AnalyzerArticle locale={locale} />;
  if (hasFeature(locale, 'screens') && slug === screenStrings(locale).slug) return <ScreenshotArticle locale={locale} />;
  const g = guideBySlug(locale, slug);
  if (!g) notFound();
  return <GuideArticle locale={locale} guide={g} />;
}

function LegalArticle({ locale, slug }: { locale: Locale; slug: LegalSlug }) {
  const page = legalPage(locale, slug);
  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-display font-extrabold tracking-display">{page.title}</h1>
      <p className="mb-8 mt-3 text-sm text-ink/70">
        {updatedLabel[locale]}{' '}
        <time dateTime={legalUpdated}>{new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(legalUpdated))}</time>
      </p>
      {page.sections.map((s) => (
        <section key={s.h} className="mb-6">
          <h2 className="mb-2 text-lg font-semibold">{s.h}</h2>
          {s.p.map((p) => (
            <p key={p} className="mb-2 text-ink/80">
              {p}
            </p>
          ))}
          {s.links && (
            <ul className="flex flex-wrap gap-x-5">
              {privacyLinks.map((x) => (
                <li key={x.href}>
                  <a href={x.href} rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark">
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}

function GuideArticle({ locale, guide: g }: { locale: Locale; guide: Guide }) {
  const c = guideChrome(locale);
  const t = ui(locale);
  const url = `${siteConfig.url}/${locale}/${g.slug}`;
  const howTo = g.sections.find((s) => s.steps);
  const answer = guideAnswer(locale, g.key);
  const updated = g.updated ?? contentUpdated;
  const jsonLd = [
    { '@context': 'https://schema.org', ...organization },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.metaDescription,
      ...(answer ? { abstract: answer } : {}),
      inLanguage: locale,
      url,
      mainEntityOfPage: url,
      image: `${siteConfig.url}/${locale}/opengraph-image`,
      datePublished: sitePublished,
      dateModified: updated,
      author: { '@id': organization['@id'] },
      publisher: { '@id': organization['@id'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${siteConfig.url}/${locale}` },
        { '@type': 'ListItem', position: 2, name: g.h1, item: url },
      ],
    },
    ...(howTo
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: g.h1,
            description: g.metaDescription,
            inLanguage: locale,
            step: howTo.steps!.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: stepName(s), text: s })),
          },
        ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: quotePrice(locale, f.a) } })),
    },
  ];
  const related = guidesFor(locale).filter((x) => x.key !== g.key);

  const answerBox = (
    <p className="mt-4 rounded-none border-s-4 border-leaf bg-leaf-light/60 px-4 py-3 text-[15px] leading-relaxed text-ink sm:mt-5 sm:px-5 sm:py-4 sm:text-base">
      <strong className="font-bold text-leaf-dark">{answerLabel[locale]}{locale === 'fr' ? '\u00a0: ' : locale === 'ja' || locale === 'zh-tw' ? '：' : ': '}</strong>
      {answer}
    </p>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-3xl px-5 pb-6 pt-10">
        <nav aria-label={trust[locale].a11y.breadcrumb} className="mb-4 text-sm text-ink/80">
          <Link href={`/${locale}`} className="hover:text-leaf">{c.breadcrumbHome}</Link>
          <span className="mx-2">›</span>
          <span>{c.guidesTitle}</span>
        </nav>
        <h1 className="text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.05] font-display font-extrabold tracking-display">{g.h1}</h1>
        <p className="mt-3 text-sm text-ink/70">
          {updatedLabel[locale]}{' '}
          <time dateTime={updated}>
            {new Intl.DateTimeFormat(intlLocale[locale], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(updated))}
          </time>
        </p>
        {/* The short answer leads (the whole method, quotable on its own); the intro moves under the tool
            so the upload button stays as high as before. */}
        {g.offer ? (
          <>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">{g.offer.lead}</p>
            <div className="mt-2">
              <SampleProofLink locale={locale} />
            </div>
          </>
        ) : answer ? (
          answerBox
        ) : (
          <p className="mt-5 text-lg leading-relaxed text-ink/80">{g.intro}</p>
        )}
      </article>

      {/* The drop zone comes right after the intro: the long explanation follows it. */}
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-2">
        <h2 className="sr-only">{c.toolTitle}</h2>
        {g.tool === 'screens' ? <ScreenshotTool locale={locale} /> : <ConverterTool locale={locale} help={howTo ? '#steps' : undefined} viewer={g.tool === 'viewer' ? viewerStrings[locale] : undefined} />}
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-6 pt-2">
        {g.offer && (
          <section className="mt-4 rounded-none border border-leaf/20 bg-leaf-light p-5 sm:p-7">
            <h2 className="text-2xl font-bold tracking-tight">{g.offer.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {g.offer.included.map((x) => (
                <li key={x} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" aria-hidden />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-ink/80"><PriceText locale={locale} text={g.offer.price} /></p>
            <a href="#tool" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-leaf px-6 py-3 font-semibold text-surface hover:bg-leaf-dark">
              {g.offer.cta}
            </a>
          </section>
        )}
        {g.offer && answer && <div className="mt-8">{answerBox}</div>}
        {answer && <p className="mt-8 text-lg leading-relaxed text-ink/80">{g.intro}</p>}
        {g.sections.map((s) => (
          <section key={s.h} id={s === howTo ? 'steps' : undefined} className="mt-8 scroll-mt-20">
            <h2 className="mb-3 text-2xl font-bold tracking-tight">{s.h}</h2>
            {s.p?.map((p) => (
              <p key={p} className="mb-3 text-ink/80">{p}</p>
            ))}
            {s.steps && (
              <ol className="list-decimal space-y-2 ps-6 text-ink/80 marker:font-semibold marker:text-leaf">
                {s.steps.map((x) => <li key={x}>{x}</li>)}
              </ol>
            )}
            {s.bullets && (
              <ul className="list-disc space-y-2 ps-6 text-ink/80 marker:text-leaf">
                {s.bullets.map((x) => <li key={x}>{x}</li>)}
              </ul>
            )}
            {s.links?.map((l) => (
              <a key={l.href} href={l.href} rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark">
                {l.label}
              </a>
            ))}
          </section>
        ))}
      </article>

      <section className="mx-auto max-w-3xl px-5 py-8">
        <h2 className="text-2xl font-bold">{t.faqTitle}</h2>
        <div className="mt-6 border-t border-sand">
          {g.faqs.map((f) => (
            <details key={f.q} className="group border-b border-sand">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="mt-1 text-xl leading-none text-leaf transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="-mt-1 max-w-[65ch] pb-6 leading-relaxed text-ink/80"><PriceText locale={locale} text={f.a} /></p>
            </details>
          ))}
        </div>
      </section>

      <nav aria-label={c.related} className="mx-auto max-w-3xl px-5 py-8">
        <h2 className="mb-4 text-xl font-bold">{c.related}</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {related.map((r) => (
            <li key={r.key}>
              <Link href={`/${locale}/${r.slug}`} className="block rounded-xl border border-sand bg-surface px-4 py-3 font-medium hover:border-leaf">
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <OtherLanguages locale={locale} path={(l) => guidePath(l, g.key)} />
    </>
  );
}

/** "No file yet?": the export steps under the analyzer, for visitors who arrive without an export. */
function ExportHelp({ locale, help }: { locale: Locale; help: NonNullable<AnalyzerStrings['exportHelp']> }) {
  const guide = guidePath(locale, help.guideKey);
  return (
    <div className="mt-6 rounded-none border border-sand bg-paper/60 p-5 sm:p-6">
      <h2 className="text-lg font-bold">{help.title}</h2>
      <ol className="mt-3 list-decimal space-y-2 ps-5 text-ink/80">
        {help.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {guide && (
        <Link href={guide} className="mt-4 inline-block font-semibold text-leaf-dark underline underline-offset-4 hover:text-leaf">
          {help.guideLink}
        </Link>
      )}
    </div>
  );
}

function AnalyzerArticle({ locale }: { locale: Locale }) {
  const a = analyzer(locale);
  const c = guideChrome(locale);
  const t = ui(locale);
  const url = `${siteConfig.url}/${locale}/${a.slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: a.h1,
      url,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      inLanguage: locale,
      description: a.metaDescription,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: priceValue(locale).priceCurrency },
      featureList: a.what,
      publisher: organization,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${siteConfig.url}/${locale}` },
        { '@type': 'ListItem', position: 2, name: a.h1, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: quotePrice(locale, f.a) } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-5xl px-5 pb-10 pt-6 sm:pt-14">
        <nav aria-label={trust[locale].a11y.breadcrumb} className="mb-3 text-sm text-ink/80 sm:mb-4">
          <Link href={`/${locale}`} className="hover:text-leaf">{c.breadcrumbHome}</Link>
        </nav>
        <h1 className="max-w-[18ch] text-[clamp(2.35rem,5.2vw,4rem)] leading-[1.02] font-display font-extrabold tracking-display">{a.h1}</h1>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink/80 sm:mt-5 sm:text-lg">{a.intro}</p>
        {/* On phones the tool comes first, above the fold; the link to the PDF converter follows it. */}
        <div className="flex flex-col">
          <p className="order-2 mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-ink/80 sm:order-1">
            {t.nav.toPdf}
            <Link href={`/${locale}#tool`} className="rounded-full border-2 border-leaf bg-leaf-light px-4 py-1 font-bold text-leaf-dark hover:bg-leaf hover:text-surface">
              {t.nav.convert}
            </Link>
          </p>
          <div className="order-1 mt-5 sm:order-2 sm:mt-9">
            <AnalyzerTool locale={locale} />
          </div>
        </div>
        {a.exportHelp && <ExportHelp locale={locale} help={a.exportHelp} />}
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-3xl font-display font-extrabold tracking-display">{a.whatTitle}</h2>
        <ul className="mt-6 grid gap-x-12 border-t border-sand md:grid-cols-2">
          {a.what.map((w) => (
            <li key={w} className="border-b border-sand py-4 text-ink/80">{w}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-12">
        <h2 className="text-3xl font-display font-extrabold tracking-display">{t.faqTitle}</h2>
        <div className="mt-8 border-t border-sand">
          {a.faqs.map((f) => (
            <details key={f.q} className="group border-b border-sand">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="mt-1 text-xl leading-none text-leaf transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="-mt-1 max-w-[65ch] pb-6 leading-relaxed text-ink/80"><PriceText locale={locale} text={f.a} /></p>
            </details>
          ))}
        </div>
      </section>
      <OtherLanguages locale={locale} path={analyzerPath} />
    </>
  );
}

function ScreenshotArticle({ locale }: { locale: Locale }) {
  const a = screenStrings(locale);
  const c = guideChrome(locale);
  const t = ui(locale);
  const url = `${siteConfig.url}/${locale}/${a.slug}`;
  const howTo = a.sections.find((x) => x.steps)!;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: a.h1,
      url,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      inLanguage: locale,
      description: a.metaDescription,
      offers: [
        { '@type': 'Offer', name: a.freeNote(siteConfig.free.screenshots), price: '0', priceCurrency: priceValue(locale).priceCurrency },
        { '@type': 'Offer', name: buy[locale].bundle, description: `${a.plans.text.name}, ${a.plans.proof.name}`, ...priceValue(locale) },
      ],
      publisher: organization,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: howTo.h,
      description: a.metaDescription,
      inLanguage: locale,
      totalTime: 'PT2M',
      step: howTo.steps!.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${siteConfig.url}/${locale}` },
        { '@type': 'ListItem', position: 2, name: a.h1, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: quotePrice(locale, f.a) } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-5xl px-5 pb-10 pt-10 sm:pt-14">
        <nav aria-label={trust[locale].a11y.breadcrumb} className="mb-4 text-sm text-ink/80">
          <Link href={`/${locale}`} className="hover:text-leaf">{c.breadcrumbHome}</Link>
        </nav>
        <h1 className="max-w-[20ch] text-[clamp(2.15rem,5vw,3.6rem)] leading-[1.04] font-display font-extrabold tracking-display">{a.h1}</h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink/80">{a.intro}</p>
        <div className="mt-7 sm:mt-9">
          <ScreenshotTool locale={locale} />
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-8">
        {a.sections.map((x) => (
          <section key={x.h} className="mt-8">
            <h2 className="mb-3 text-2xl font-bold tracking-tight">{x.h}</h2>
            {x.p?.map((p) => (
              <p key={p} className="mb-3 text-ink/80">{p}</p>
            ))}
            {x.steps && (
              <ol className="list-decimal space-y-2 ps-6 text-ink/80 marker:font-semibold marker:text-leaf">
                {x.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            )}
            {x.bullets && (
              <ul className="list-disc space-y-2 ps-6 text-ink/80 marker:text-leaf">
                {x.bullets.map((s) => <li key={s}>{s}</li>)}
              </ul>
            )}
          </section>
        ))}
        <p className="mt-8">
          <Link href={`/${locale}#tool`} className="inline-block py-2.5 font-semibold text-leaf underline decoration-2 underline-offset-4 hover:text-leaf-dark">
            {t.nav.convert} (WhatsApp, Snapchat, Instagram, Messenger)
          </Link>
        </p>
      </article>

      <section className="mx-auto max-w-3xl px-5 py-8">
        <h2 className="text-2xl font-bold">{t.faqTitle}</h2>
        <div className="mt-6 border-t border-sand">
          {a.faqs.map((f) => (
            <details key={f.q} className="group border-b border-sand">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="mt-1 text-xl leading-none text-leaf transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="-mt-1 max-w-[65ch] pb-6 leading-relaxed text-ink/80"><PriceText locale={locale} text={f.a} /></p>
            </details>
          ))}
        </div>
      </section>
      <OtherLanguages locale={locale} path={screensPath} />
    </>
  );
}
