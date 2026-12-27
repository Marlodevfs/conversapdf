import PriceText from '@/components/PriceText';
import TaxNote from '@/components/TaxNote';
import SampleProofLink from '@/components/SampleProofLink';
import type { Metadata } from 'next';
import Price from '@/components/Price';
import { notFound } from 'next/navigation';
import { Check, CreditCard, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import SamplePage from '@/components/SamplePage';
import { hasFeature, isLocale, locales, siteConfig, textOnlyHome, type Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { priceFor, priceValue, quotePrice, taxExampleTotal } from '@/lib/pricing';
import { checkoutStrings } from '@/lib/i18n/checkout-all';
import { hreflangMap } from '@/lib/alternates';
import { intlLocale } from '@/lib/i18n/pdf';
import ConverterTool from '@/components/ConverterTool';
import Link from 'next/link';
import { guideByKey, guideChrome, guidesFor } from '@/lib/guides';
import GuideGroups from '@/components/GuideGroups';
import { analyzer } from '@/lib/analyzer/i18n';
import { freeStrings, screenStrings } from '@/lib/screens/i18n';
import { ImageIcon } from 'lucide-react';
import { organization, stepName } from '@/lib/seo';
import { buy } from '@/lib/i18n/trust';

type Props = { params: Promise<{ locale: string }> };


const officialHelp: Record<Locale, string> = {
  es: 'Guía oficial de WhatsApp: cómo exportar el historial de chat (en inglés)',
  pt: 'Guia oficial do WhatsApp: como exportar o histórico de conversas (em inglês)',
  it: 'Guida ufficiale di WhatsApp: come esportare la cronologia chat (in inglese)',
  fr: 'Aide officielle de WhatsApp : exporter l’historique d’une discussion (en anglais)',
  de: 'Offizielle WhatsApp-Hilfe: Chatverlauf exportieren (auf Englisch)',
  en: 'Official WhatsApp help: how to export your chat history',
  ja: 'WhatsApp公式ヘルプ：トーク履歴のエクスポート（英語）',
  ko: 'WhatsApp 공식 도움말: 대화 내보내기 (영어)',
  th: 'ความช่วยเหลือทางการของ WhatsApp: วิธีส่งออกประวัติแชท (ภาษาอังกฤษ)',
  'zh-tw': 'WhatsApp 官方說明：如何匯出聊天記錄（英文）',
  ar: 'مساعدة واتساب الرسمية: كيفية تصدير سجل المحادثة (بالإنجليزية)',
  id: 'Bantuan resmi WhatsApp: cara mengekspor riwayat chat (dalam bahasa Inggris)',
  tr: 'Resmî WhatsApp yardımı: sohbet geçmişi nasıl dışa aktarılır (İngilizce)',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = ui(locale);
  const languages = hreflangMap((l) => `/${l}`);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: `${siteConfig.url}/${locale}`, languages },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      locale: intlLocale[locale].replace('-', '_'),
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui(locale as Locale);
  const f = freeStrings(locale);
  const b = buy[locale];
  const c = checkoutStrings[locale];
  const euros = priceFor(locale).currency === 'EUR';
  /** What the price becomes at the payment (siteConfig.tax). */
  const taxes = siteConfig.tax.mode === 'included' ? c.taxIncluded : `${c.taxNote}${euros ? ` ${c.taxExample.replace('{t}', taxExampleTotal(locale))}` : ''}`;
  // The question about the payment goes before the last two (what the purchase covers, refund).
  const faqs = [...t.faqs.slice(0, -2), { q: c.faq, a: `${c.window} ${taxes} ${c.email} ${c.address}` }, ...t.faqs.slice(-2)];
  const homeEditions = (textOnlyHome.includes(locale) ? ['text', 'proof'] : ['text', 'photos', 'proof']) as ('text' | 'photos' | 'proof')[];
  const sc = hasFeature(locale, 'screens') ? screenStrings(locale) : null;
  const an = hasFeature(locale, 'analyzer') ? analyzer(locale) : null;
  const guides = guidesFor(locale);
  // The tool reads Instagram and Messenger exports in every language; the chip links to a guide where one exists.
  const heroGuides = ['instagram', 'messenger'] as const;

  const jsonLd = [
    { '@context': 'https://schema.org', ...organization },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: siteConfig.name,
      url: `${siteConfig.url}/${locale}`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      inLanguage: locale,
      description: t.meta.description,
      browserRequirements: 'Requires JavaScript. Works in any modern browser on iPhone, Android, Windows and Mac.',
      featureList: [...t.plans.proof.features.slice(1), `${t.hero.also[0]}Instagram${t.hero.also[1]}Messenger`.trim()],
      publisher: { '@id': organization['@id'] },
      offers: [
        { '@type': 'Offer', name: f.badge, price: '0', priceCurrency: priceFor(locale).currency },
        { '@type': 'Offer', name: b.bundle, description: homeEditions.map((e) => t.plans[e].name).join(', '), ...priceValue(locale) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: t.howTitle,
      description: t.howIntro,
      inLanguage: locale,
      totalTime: 'PT2M',
      tool: [{ '@type': 'HowToTool', name: 'WhatsApp' }],
      step: [
        ...[t.iphone, t.android].map((os) => ({
          '@type': 'HowToSection',
          name: os.title,
          itemListElement: os.steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, name: stepName(text), text })),
        })),
        { '@type': 'HowToStep', name: stepName(t.howTip), text: t.howTip, url: `${siteConfig.url}/${locale}#tool` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: quotePrice(locale, f.a) } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-16">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-sand bg-surface px-3.5 py-1.5 text-sm sm:mb-4 font-semibold text-ink/80">
            {f.badge}
          </p>
          <h1 className="max-w-[18ch] text-[clamp(1.85rem,4.4vw,3.3rem)] leading-[1.05] font-display font-extrabold tracking-display">{t.hero.title}</h1>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink/80 sm:mt-5 sm:text-lg">{t.hero.subtitle}</p>
          <div className="mt-4 lg:hidden">
            <SamplePage locale={locale} peek />
          </div>
          {/* Phones and tablets: the example fades out just above the tool, without covering it. */}
          <div className="relative lg:mt-6">
            <ConverterTool locale={locale} />
          </div>
          {(heroGuides.length > 0 || sc) && (
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="text-sm font-semibold text-ink/80 sm:text-base">{t.hero.also[0].trim()}</span>
            <span className="flex flex-wrap gap-2">
            {heroGuides.map((k) => {
              const g = guideByKey(locale, k);
              const label = (
                <>
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                  {k === 'instagram' ? 'Instagram' : 'Messenger'}
                </>
              );
              const chip = 'inline-flex items-center gap-1.5 rounded-full border-2 border-leaf bg-leaf-light px-3 py-1 text-[15px] font-bold sm:px-4 sm:py-1.5 sm:text-base text-leaf-dark';
              return g ? (
                <a key={k} href={`/${locale}/${g.slug}`} className={`${chip} transition-colors hover:bg-leaf hover:text-white`}>
                  {label}
                </a>
              ) : (
                <span key={k} className={chip}>
                  {label}
                </span>
              );
            })}
              {sc && (
              <a
                href={`/${locale}/${sc.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-leaf bg-leaf-light px-3 py-1 text-[15px] font-bold sm:px-4 sm:py-1.5 sm:text-base text-leaf-dark transition-colors hover:bg-leaf hover:text-white"
              >
                <ImageIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden />
                {sc.chip}
              </a>
              )}
            </span>
          </div>
          )}
        </div>
        <div className="hidden lg:block lg:pt-24">
          <SamplePage locale={locale} />
        </div>
      </section>

      <section id="how" className="scroll-mt-20 border-y border-sand bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-display font-extrabold tracking-display sm:text-4xl">{t.howTitle}</h2>
          <p className="mt-3 max-w-[60ch] text-ink/80">{t.howIntro}</p>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {[t.iphone, t.android].map((device) => (
              <div key={device.title}>
                <h3 className="border-b-2 border-ink pb-3 text-xl font-bold">{device.title}</h3>
                <ol className="mt-2">
                  {device.steps.map((s, i) => (
                    <li key={s} className="flex gap-4 border-b border-sand py-3.5">
                      <span className="w-6 shrink-0 text-xl font-extrabold leading-6 text-leaf">{i + 1}</span>
                      <span className="text-ink/85">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[60ch] text-ink/80">{t.howTip}</p>
          <p className="mt-3 text-sm">
            <a
              href="https://whatsapp.com/faq/en/android/23756533"
              target="_blank"
              rel="noopener"
              className="inline-block py-2.5 font-medium text-leaf underline decoration-1 underline-offset-4 hover:text-leaf-dark"
            >
              {officialHelp[locale]}
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-display font-extrabold tracking-display sm:text-4xl">{t.usesTitle}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {t.uses.map((u) => (
            <div key={u.title}>
              <h3 className="text-lg font-bold">{u.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{u.text}</p>
            </div>
          ))}
        </div>
        {(an || sc) && (
        <p className="mt-10">
          {an && (
          <Link href={`/${locale}/${an.slug}`} className="inline-block py-2.5 font-semibold text-leaf underline decoration-2 underline-offset-4 hover:text-leaf-dark">
            {an.label}
          </Link>
          )}
          {an && sc && <span className="mx-3 text-ink/40" aria-hidden>·</span>}
          {sc && (
          <Link href={`/${locale}/${sc.slug}`} className="inline-block py-2.5 font-semibold text-leaf underline decoration-2 underline-offset-4 hover:text-leaf-dark">
            {sc.label}
          </Link>
          )}
        </p>
        )}
      </section>

      <section id="privacy" className="scroll-mt-20 border-y border-sand bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-display font-extrabold tracking-display sm:text-4xl">{t.privacySection.title}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {t.privacySection.points.map((p, i) => {
              const Icon = [Lock, ShieldCheck, CreditCard][i] ?? Lock;
              return (
                <div key={p.title}>
                  <Icon className="h-6 w-6 text-leaf" aria-hidden />
                  <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/80">{p.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-3xl font-display font-extrabold tracking-display sm:text-4xl">{t.pricingTitle}</h2>
        <p className="mt-3 max-w-[60ch] text-ink/80">{t.pricingIntro}</p>
        {/* One price unlocks every version: the card lists what the payment includes. */}
        <div className="mt-10 rounded-2xl border-2 border-leaf bg-surface p-7 shadow-[0_24px_60px_-28px_rgba(37,84,232,.5)] sm:p-9">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-xl font-bold">{b.bundle}</h3>
              <p className="mt-1 text-sm text-ink/80">{t.oneTime}</p>
              <p className="mt-1 max-w-[46ch] text-sm text-ink/80"><TaxNote locale={locale} /></p>
            </div>
            <p className="text-5xl tabular-nums font-display font-extrabold tracking-display"><Price locale={locale} small="text-lg" /></p>
          </div>
          <div className={`mt-8 grid gap-8 ${homeEditions.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {homeEditions.map((e) => (
              <div key={e}>
                <h4 className="flex flex-wrap items-center gap-2 font-bold">
                  {t.plans[e].name}
                  {e === 'text' && <span className="rounded-full bg-leaf-light px-2.5 py-0.5 text-xs font-bold text-leaf-dark">{f.free}</span>}
                </h4>
                <p className="mt-1 text-sm text-ink/80">{t.plans[e].desc}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {t.plans[e].features.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
                {e === 'proof' && (
                  <div className="mt-2">
                    <SampleProofLink locale={locale} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <a
            href={`/${locale}#tool`}
            className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full bg-leaf px-6 py-2.5 text-base font-semibold text-white transition-colors hover:bg-leaf-dark"
          >
            {t.nav.convert}
          </a>
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm text-ink/80">
          <Lock className="h-4 w-4" aria-hidden /> {t.hero.privacy}
        </p>
      </section>

      {guides.length > 0 && (
      <section id="guides" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-3xl font-display font-extrabold tracking-display sm:text-4xl">{guideChrome(locale).guidesTitle}</h2>
        <p className="mt-3 max-w-[60ch] text-ink/80">{guideChrome(locale).guidesIntro}</p>
        <div className="mt-8">
          <GuideGroups locale={locale} />
        </div>
      </section>
      )}

      <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-3xl font-display font-extrabold tracking-display sm:text-4xl">{t.faqTitle}</h2>
        <div className="mt-8 max-w-3xl border-t border-sand">
          {faqs.map((f) => (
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
    
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-sand bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[40ch] text-lg font-semibold">{t.hero.privacy}</p>
          <a href={`/${locale}#tool`} className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-leaf px-6 py-2.5 text-base font-semibold text-white hover:bg-leaf-dark">
            {t.nav.convert}
          </a>
        </div>
      </section>
    </>
  );
}
