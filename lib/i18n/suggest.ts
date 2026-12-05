import type { Locale } from '@/config/site';

/**
 * Banner offered when the browser's language differs from the page's. Each text is
 * written in the language it proposes, since that is the one the visitor reads.
 */
export const langSuggest: Record<Locale, { msg: string; go: string; close: string }> = {
  en: { msg: 'This page is available in English', go: 'View in English', close: 'Close' },
  fr: { msg: 'Cette page est disponible en français', go: 'Voir en français', close: 'Fermer' },
  es: { msg: 'Esta página está disponible en español', go: 'Ver en español', close: 'Cerrar' },
  pt: { msg: 'Esta página está disponível em português', go: 'Ver em português', close: 'Fechar' },
  it: { msg: 'Questa pagina è disponibile in italiano', go: 'Vedi in italiano', close: 'Chiudi' },
  de: { msg: 'Diese Seite gibt es auch auf Deutsch', go: 'Auf Deutsch ansehen', close: 'Schließen' },
  ja: { msg: 'このページは日本語でもご覧いただけます', go: '日本語で見る', close: '閉じる' },
  ko: { msg: '이 페이지는 한국어로도 볼 수 있습니다', go: '한국어로 보기', close: '닫기' },
  th: { msg: 'หน้านี้มีให้บริการเป็นภาษาไทย', go: 'ดูเป็นภาษาไทย', close: 'ปิด' },
  'zh-tw': { msg: '此頁面有繁體中文版本', go: '切換為繁體中文', close: '關閉' },
  ar: { msg: 'هذه الصفحة متوفرة بالعربية', go: 'عرض بالعربية', close: 'إغلاق' },
  id: { msg: 'Halaman ini tersedia dalam bahasa Indonesia', go: 'Lihat dalam bahasa Indonesia', close: 'Tutup' },
  tr: { msg: 'Bu sayfa Türkçe olarak da mevcut', go: 'Türkçe görüntüle', close: 'Kapat' },
};
