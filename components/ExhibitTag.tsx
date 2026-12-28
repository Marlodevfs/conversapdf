import type { Locale } from '@/config/site';

/** Numbers the sample like a document in a file, and says that it is an example. */
const label: Record<Locale, string> = {
  es: 'Prueba n.º 01 / Ejemplo',
  pt: 'Anexo n.º 01 / Exemplo',
  it: 'Allegato n. 01 / Esempio',
  fr: 'Pièce n° 01 / Exemple',
  de: 'Anlage 01 / Beispiel',
  en: 'Exhibit 01 / Example',
  ja: '資料01 / 例',
  ko: '자료 01 / 예시',
  th: 'เอกสาร 01 / ตัวอย่าง',
  'zh-tw': '附件 01 / 範例',
  ar: 'المستند 01 / مثال',
  id: 'Lampiran 01 / Contoh',
  tr: 'Ek 01 / Örnek',
};

export default function ExhibitTag({ locale, className = '' }: { locale: Locale; className?: string }) {
  return <span className={`inline-block bg-marker px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-ink ${className}`}>{label[locale]}</span>;
}
