import type { Locale } from '@/config/site';
import { siteConfig } from '@/config/site';

/** Mise en ligne du site. */
export const sitePublished = '2026-11-21';
/** Dernière vraie mise à jour du contenu : à changer quand les pages changent (sitemap + dates affichées). */
export const contentUpdated = '2026-12-04';

/** Comptes officiels (schema.org sameAs). */
export const sameAs = ['https://www.tiktok.com/@conversapdf'];

export const organization = {
  '@type': 'Organization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.contact.email,
  logo: { '@type': 'ImageObject', url: `${siteConfig.url}/apple-icon.png`, width: 180, height: 180 },
  sameAs,
};

export const updatedLabel: Record<Locale, string> = {
  es: 'Actualizado el',
  pt: 'Atualizado em',
  it: 'Aggiornato il',
  fr: 'Mis à jour le',
  de: 'Aktualisiert am',
  en: 'Updated',
  ja: '最終更新',
  ko: '최종 업데이트',
  th: 'อัปเดตเมื่อ',
  'zh-tw': '最後更新',
  ar: 'آخر تحديث',
  id: 'Diperbarui',
  tr: 'Güncelleme',
};
