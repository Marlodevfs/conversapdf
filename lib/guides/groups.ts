import type { Locale } from '@/config/site';
import type { GuideKey } from './types';

export const guideGroupIds = ['whatsapp', 'apps', 'proof'] as const;
export type GuideGroupId = (typeof guideGroupIds)[number];

/**
 * Where each guide is listed. Exhaustive on purpose: a new guide key does not
 * compile until it has a group, so no guide ends up unlisted.
 */
export const guideGroup: Record<GuideKey, GuideGroupId> = {
  iphone: 'whatsapp',
  android: 'whatsapp',
  photos: 'whatsapp',
  group: 'whatsapp',
  print: 'whatsapp',
  txt: 'whatsapp',
  save: 'whatsapp',
  line: 'apps',
  kakao: 'apps',
  instagram: 'apps',
  messenger: 'apps',
  sms: 'apps',
  imessage: 'apps',
  telegram: 'apps',
  snapchat: 'apps',
  evidence: 'proof',
  harassment: 'proof',
  dispute: 'proof',
};

export type GroupTitles = Record<GuideGroupId | 'tools', string>;

/** Headings of the guide lists, in each language. */
export const groupTitles: Record<Locale, GroupTitles> = {
  en: { tools: 'Tools', whatsapp: 'Export WhatsApp', apps: 'Other apps', proof: 'Evidence & legal use' },
  fr: { tools: 'Outils', whatsapp: 'Exporter WhatsApp', apps: 'Autres applications', proof: 'Preuve et usage légal' },
  es: { tools: 'Herramientas', whatsapp: 'Exportar WhatsApp', apps: 'Otras aplicaciones', proof: 'Pruebas y uso legal' },
  pt: { tools: 'Ferramentas', whatsapp: 'Exportar o WhatsApp', apps: 'Outros aplicativos', proof: 'Provas e uso legal' },
  it: { tools: 'Strumenti', whatsapp: 'Esportare WhatsApp', apps: 'Altre app', proof: 'Prove e uso legale' },
  de: { tools: 'Werkzeuge', whatsapp: 'WhatsApp exportieren', apps: 'Andere Apps', proof: 'Beweise und rechtliche Nutzung' },
  ja: { tools: 'ツール', whatsapp: 'WhatsAppを書き出す', apps: 'その他のアプリ', proof: '証拠と法的な利用' },
  ko: { tools: '도구', whatsapp: 'WhatsApp 내보내기', apps: '다른 앱', proof: '증거 및 법적 활용' },
  th: { tools: 'เครื่องมือ', whatsapp: 'ส่งออก WhatsApp', apps: 'แอปอื่น ๆ', proof: 'หลักฐานและการใช้ทางกฎหมาย' },
  'zh-tw': { tools: '工具', whatsapp: '匯出 WhatsApp', apps: '其他應用程式', proof: '證據與法律用途' },
  ar: { tools: 'الأدوات', whatsapp: 'تصدير واتساب', apps: 'تطبيقات أخرى', proof: 'الأدلة والاستخدام القانوني' },
  id: { tools: 'Alat', whatsapp: 'Ekspor WhatsApp', apps: 'Aplikasi lain', proof: 'Bukti dan penggunaan hukum' },
  tr: { tools: 'Araçlar', whatsapp: "WhatsApp'ı dışa aktarma", apps: 'Diğer uygulamalar', proof: 'Kanıt ve hukuki kullanım' },
};
