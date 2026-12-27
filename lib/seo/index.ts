import type { Locale } from '@/config/site';
import { siteConfig } from '@/config/site';

/** Mise en ligne du site. */
export const sitePublished = '2026-11-21';
/** Dernière vraie mise à jour du contenu : à changer quand les pages changent (sitemap + dates affichées). */
export const contentUpdated = '2026-12-27';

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

/** A short HowTo step name from its sentence: its first clause (at least 20 characters), without the final stop. */
export function stepName(text: string): string {
  const sentence = text.split(/(?<=[.!?。！？])\s/)[0].replace(/[.。!！?？]+$/, '').trim();
  let cut = sentence;
  for (const m of sentence.matchAll(/\s?[:：;,，、]\s|\s\(/g)) {
    if ((m.index ?? 0) >= 20) {
      cut = sentence.slice(0, m.index);
      break;
    }
  }
  if (cut.length <= 70) return cut;
  const words = cut.slice(0, 70).split(' ');
  return words.slice(0, -1).join(' ');
}
