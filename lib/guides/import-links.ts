import type { Locale } from '@/config/site';

/**
 * Slug of the export guide the import help links to, per locale: the iPhone guide,
 * else the LINE or KakaoTalk one (null: link to the home page's "how" section).
 *
 * Kept apart from lib/guides so the converter does not ship every guide of every
 * language to the browser. scripts/test-locales.ts checks it against guideByKey.
 */
export const importGuideSlug: Record<Locale, string | null> = {
  es: 'exportar-chat-whatsapp-iphone',
  pt: 'exportar-conversa-whatsapp-iphone',
  it: 'esportare-chat-whatsapp-iphone',
  fr: 'exporter-conversation-whatsapp-iphone',
  de: 'whatsapp-chat-exportieren-iphone',
  en: 'export-whatsapp-chat-iphone',
  ja: 'line-talk-history-pdf',
  ko: 'kakaotalk-chat-pdf',
  th: 'line-chat-pdf',
  'zh-tw': 'line-chat-history-pdf',
  ar: null,
  id: null,
  tr: null,
};
