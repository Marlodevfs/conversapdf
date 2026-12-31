import PriceText from '@/components/PriceText';
import TaxNote from '@/components/TaxNote';
import SampleProofLink from '@/components/SampleProofLink';
import type { Metadata } from 'next';
import Price from '@/components/Price';
import { trust } from '@/lib/i18n/trust';
import { notFound } from 'next/navigation';
import { Check, MessageCircle } from 'lucide-react';
import ExhibitTag from '@/components/ExhibitTag';
import SamplePage from '@/components/SamplePage';
import { sampleDay, samples } from '@/lib/sample-chat';
import { hasFeature, isLocale, locales, siteConfig, textOnlyHome, type Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { priceFor, priceValue, quotePrice, taxExampleTotal } from '@/lib/pricing';
import { checkoutStrings } from '@/lib/i18n/checkout-all';
import { pageAlternates } from '@/lib/alternates';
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
  fr: 'Aide officielle de WhatsApp : exporter l’historique d’une discussion (en anglais)',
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
  const languages = pageAlternates(locale, (l) => `/${l}`);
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
  const sample = samples[locale];
  const quoted = sample.msgs.find((m) => m.mark)!;
  const [before, after] = quoted.text.split(quoted.amount!);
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
  const heroGuides = ['instagram', 'messenger', 'line', 'kakao', 'snapchat'] as const;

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

      {/* What the site does in one line, the message someone will want to keep, then the tool. */}
      <section>
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-4 sm:pt-5">
          <h1 className="text-balance text-[2rem] font-extrabold leading-[1.1] tracking-display sm:text-2xl sm:font-bold sm:leading-snug sm:tracking-normal">{t.hero.title}</h1>
          <figure className="mt-3 sm:mt-4">
            <ExhibitTag locale={locale} className="mb-2" />
            <figcaption className="text-sm font-semibold text-ink/75 sm:text-base">
              <bdi>{quoted.who}</bdi>, <bdi>{sampleDay(locale)}</bdi>, <span className="tabular-nums">{quoted.time}</span>
            </figcaption>
            <blockquote className="quote mt-2 max-w-[30ch] text-balance text-xl sm:text-[clamp(2rem,min(5.4vw,7.2vh),4.25rem)] font-extrabold leading-[1.1] tracking-display sm:[@media(max-height:950px)]:text-[clamp(2rem,min(5vw,6.2vh),3.5rem)]">
              <q>
                {before}
                <span className="marker whitespace-nowrap px-[.08em]">{quoted.amount}</span>
                {after}
              </q>
            </blockquote>
          </figure>
          <div className="mt-5 grid items-start gap-x-12 gap-y-6 border-t-4 border-ink pt-5 lg:grid-cols-2 lg:[&:has([data-chat-ready])]:grid-cols-1">
            {/* Phones: the tool comes first, the explanation and the other apps follow it. */}
            <div className="min-w-0 lg:order-2 lg:has-[[data-chat-ready]]:order-first lg:has-[[data-chat-ready]]:mx-auto lg:has-[[data-chat-ready]]:w-full lg:has-[[data-chat-ready]]:max-w-3xl">
              <ConverterTool locale={locale} />
            </div>
            <div className="min-w-0 lg:order-1">
              <p className="mb-6 max-w-[40ch] text-lg leading-relaxed sm:text-2xl sm:leading-snug">{t.hero.subtitle}</p>
              {(heroGuides.length > 0 || sc) && (
          <div className="flex flex-wrap items-center gap-1.5 text-sm">
            <span className="w-full text-ink/70">{t.hero.also[0].trim()}</span>
            {heroGuides.map((k) => {
              const g = guideByKey(locale, k);
              const label = (
                <>
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                  {{ instagram: 'Instagram', messenger: 'Messenger', line: 'LINE', kakao: 'KakaoTalk', snapchat: 'Snapchat' }[k]}
                </>
              );
              const chip = 'inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap border border-ink/30 px-2.5 font-medium text-ink/80 lg:min-h-9';
              return g ? (
                <a key={k} href={`/${locale}/${g.slug}`} className={`${chip} hover:border-ink hover:text-ink`}>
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
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap border border-ink/30 px-2.5 font-medium text-ink/80 hover:border-ink hover:text-ink lg:min-h-9"
              >
                <ImageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {sc.chip}
              </a>
            )}
          </div>
          )}
            </div>
          </div>
        </div>
      </section>

      {/* What comes out: one page of the PDF, with the same message highlighted. */}
      <section className="border-y-4 border-ink px-5 py-14">
        <SamplePage locale={locale} />
      </section>

      <section id="how" className="scroll-mt-20 border-b border-ink/20">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-4xl font-display font-extrabold leading-[1.05] tracking-display sm:text-6xl">{t.howTitle}</h2>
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
        <h2 className="text-4xl font-display font-extrabold leading-[1.05] tracking-display sm:text-6xl">{t.usesTitle}</h2>
        <div className="mt-10 border-t-4 border-ink">
          {t.uses.map((u) => (
            <div key={u.title} className="grid gap-2 border-b border-ink/25 py-7 md:grid-cols-2 md:gap-12">
              <h3 className="text-2xl font-extrabold tracking-display sm:text-3xl">{u.title}</h3>
              <p className="max-w-[52ch] text-lg leading-relaxed">{u.text}</p>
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
          {an && sc && <span className="mx-3 text-ink/70" aria-hidden>·</span>}
          {sc && (
          <Link href={`/${locale}/${sc.slug}`} className="inline-block py-2.5 font-semibold text-leaf underline decoration-2 underline-offset-4 hover:text-leaf-dark">
            {sc.label}
          </Link>
          )}
        </p>
        )}
      </section>

      <section id="privacy" className="scroll-mt-20 bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="max-w-[14ch] text-4xl font-display font-extrabold leading-[1.05] tracking-display sm:text-7xl">{t.privacySection.title}</h2>
          <div className="mt-12">
            {t.privacySection.points.map((p) => (
              <div key={p.title} className="grid gap-2 border-t border-white/25 py-6 md:grid-cols-2 md:gap-12">
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="max-w-[52ch] text-lg leading-relaxed text-paper/80">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-4xl font-display font-extrabold leading-[1.05] tracking-display sm:text-6xl">{t.pricingTitle}</h2>
        <p className="mt-3 max-w-[60ch] text-ink/80">{t.pricingIntro}</p>
        {/* One price unlocks every version: the card lists what the payment includes. */}
        <div className="mt-10 border-4 border-ink bg-surface p-7 shadow-[10px_10px_0_#161614] sm:p-9">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-xl font-bold">{b.bundle}</h3>
              <p className="mt-1 text-sm text-ink/80">{trust[locale].scope}</p>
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
            className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-leaf px-6 py-2.5 text-base font-semibold text-surface transition-colors hover:bg-leaf-dark"
          >
            {t.nav.convert}
          </a>
        </div>
      </section>

      {guides.length > 0 && (
      <section id="guides" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-4xl font-display font-extrabold leading-[1.05] tracking-display sm:text-6xl">{guideChrome(locale).guidesTitle}</h2>
        <p className="mt-3 max-w-[60ch] text-ink/80">{guideChrome(locale).guidesIntro}</p>
        <div className="mt-8">
          <GuideGroups locale={locale} />
        </div>
      </section>
      )}

      <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="text-4xl font-display font-extrabold leading-[1.05] tracking-display sm:text-6xl">{t.faqTitle}</h2>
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
    
      <section className="border-t-4 border-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[22ch] text-3xl font-extrabold leading-tight tracking-display sm:text-5xl">{t.hero.privacy}</p>
          <a href={`/${locale}#tool`} className="inline-flex min-h-[44px] items-center whitespace-nowrap bg-leaf px-6 py-2.5 text-base font-semibold text-surface hover:bg-leaf-dark">
            {t.nav.convert}
          </a>
        </div>
      </section>
    </>
  );
}
