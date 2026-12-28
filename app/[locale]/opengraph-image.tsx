import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { isLocale, locales } from '@/config/site';
import { ui } from '@/lib/i18n/ui';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'ConversaPDF';

/** Font file for the languages the default image font cannot draw. */
const OG_FONT: Partial<Record<string, string>> = {
  ja: 'NotoSansJP-Regular.otf',
  ko: 'NotoSansKR-Regular.otf',
  'zh-tw': 'NotoSansTC-Regular.otf',
  th: 'NotoSansThai-Bold.ttf',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  // Languages with their own alphabet embed the matching Noto font (read at build time, nothing is fetched).
  // Arabic has none: satori does not shape right-to-left text, so it shows the English title.
  const file = isLocale(locale) ? OG_FONT[locale] : undefined;
  const t = ui(isLocale(locale) && locale !== 'ar' ? locale : 'en');
  const fonts = file
    ? [{ name: 'OgFont', data: await readFile(path.join(process.cwd(), 'public', 'fonts', file)), weight: 700 as const, style: 'normal' as const }]
    : undefined;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, ...(file ? { fontFamily: 'OgFont' } : {}), background: '#f5f8ff', color: '#0f172a' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 44, fontWeight: 700 }}>
          <svg width="76" height="76" viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="16" fill="#161614" /><path d="M44.5 22.5A14 14 0 1 0 44.5 39.5" fill="none" stroke="#f2ede0" stroke-width="7" stroke-linecap="round" /><path d="M19.5 40l-6 11 13-6.5z" fill="#f2ede0" /><circle cx="47" cy="31" r="4.2" fill="#f2ede0" /></svg>
          ConversaPDF
        </div>
        <div style={{ marginTop: 50, fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>{t.hero.title}</div>
        <div style={{ marginTop: 30, fontSize: 32, color: '#161614' }}>conversapdf.com</div>
      </div>
    ),
    fonts ? { ...size, fonts } : size
  );
}
