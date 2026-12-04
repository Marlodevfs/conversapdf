import type { Locale } from '@/config/site';

/**
 * Short, plain statements shown around the file drop zone, before anything is
 * imported: what is free, what is not, and that dates and times are kept.
 * The "everything stays in your browser" line is `ui(locale).hero.privacy`.
 */
export interface TrustStrings {
  /** Free limits and paid options in one sentence. `price` is the lowest price, already formatted. */
  limits: (messages: number, screenshots: number, price: string, proof: string) => string;
  /** Timestamps are kept on every message. */
  times: string;
  /** Shown once a loaded chat is past the free limit. `count` is already formatted. */
  over: (count: string, max: number, price: string) => string;
  /** Label of the "same page in other languages" links. */
  otherLanguages: string;
  /** Accessibility labels: skip link, breadcrumb and main navigation landmarks. */
  a11y: { skip: string; breadcrumb: string; mainNav: string; menu: string };
}

export const trust: Record<Locale, TrustStrings> = {
  es: {
    limits: (m, s, p, e) => `Gratis hasta ${m} mensajes o ${s} capturas. Chats más largos: vista previa gratis y luego desde ${p}, pago único por chat. La edición ${e} siempre es de pago.`,
    times: 'Cada mensaje conserva su fecha y hora.',
    over: (n, m, p) => `Este chat tiene ${n} mensajes, más de los ${m} gratuitos. La vista previa es gratis; el PDF cuesta desde ${p}.`,
    otherLanguages: 'Esta página en otros idiomas',
    a11y: { skip: 'Saltar al contenido', breadcrumb: 'Ruta de navegación', mainNav: 'Navegación principal', menu: 'Menú' },
  },
  pt: {
    limits: (m, s, p, e) => `Grátis até ${m} mensagens ou ${s} capturas de tela. Conversas maiores: pré-visualização grátis e depois a partir de ${p}, pagamento único por conversa. A edição ${e} é sempre paga.`,
    times: 'Cada mensagem mantém a data e a hora.',
    over: (n, m, p) => `Esta conversa tem ${n} mensagens, acima das ${m} gratuitas. A pré-visualização é grátis; o PDF custa a partir de ${p}.`,
    otherLanguages: 'Esta página em outros idiomas',
    a11y: { skip: 'Ir para o conteúdo', breadcrumb: 'Trilha de navegação', mainNav: 'Navegação principal', menu: 'Menu' },
  },
  it: {
    limits: (m, s, p, e) => `Gratis fino a ${m} messaggi o ${s} screenshot. Chat più lunghe: anteprima gratuita, poi da ${p}, pagamento unico per chat. L’edizione ${e} è sempre a pagamento.`,
    times: 'Ogni messaggio conserva data e ora.',
    over: (n, m, p) => `Questa chat ha ${n} messaggi, oltre i ${m} gratuiti. L’anteprima è gratuita; il PDF costa da ${p}.`,
    otherLanguages: 'Questa pagina in altre lingue',
    a11y: { skip: 'Vai al contenuto', breadcrumb: 'Percorso di navigazione', mainNav: 'Navigazione principale', menu: 'Menu' },
  },
  fr: {
    limits: (m, s, p, e) => `Gratuit jusqu’à ${m} messages ou ${s} captures d’écran. Conversations plus longues : aperçu gratuit, puis dès ${p}, paiement unique par conversation. L’édition ${e} est toujours payante.`,
    times: 'Chaque message garde sa date et son heure.',
    over: (n, m, p) => `Cette conversation compte ${n} messages, au-delà des ${m} gratuits. L’aperçu est gratuit ; le PDF coûte dès ${p}.`,
    otherLanguages: 'Cette page dans d’autres langues',
    a11y: { skip: 'Aller au contenu', breadcrumb: 'Fil d’Ariane', mainNav: 'Navigation principale', menu: 'Menu' },
  },
  de: {
    limits: (m, s, p, e) => `Kostenlos bis ${m} Nachrichten oder ${s} Screenshots. Längere Chats: kostenlose Vorschau, danach ab ${p}, einmalige Zahlung pro Chat. Die Edition „${e}“ ist immer kostenpflichtig.`,
    times: 'Jede Nachricht behält Datum und Uhrzeit.',
    over: (n, m, p) => `Dieser Chat hat ${n} Nachrichten, mehr als die ${m} kostenlosen. Die Vorschau ist kostenlos; das PDF kostet ab ${p}.`,
    otherLanguages: 'Diese Seite in anderen Sprachen',
    a11y: { skip: 'Zum Inhalt springen', breadcrumb: 'Brotkrümelnavigation', mainNav: 'Hauptnavigation', menu: 'Menü' },
  },
  en: {
    limits: (m, s, p, e) => `Free up to ${m} messages or ${s} screenshots. Longer chats: free preview, then from ${p}, one-time payment per chat. The ${e} edition is always paid.`,
    times: 'Every message keeps its date and time.',
    over: (n, m, p) => `This chat has ${n} messages, over the ${m} free ones. The preview is free; the PDF is from ${p}.`,
    otherLanguages: 'This page in other languages',
    a11y: { skip: 'Skip to content', breadcrumb: 'Breadcrumb', mainNav: 'Main navigation', menu: 'Menu' },
  },
  ja: {
    limits: (m, s, p, e) => `${m}メッセージ、またはスクリーンショット${s}枚までは無料。それより長いトークは、無料プレビューのあと${p}から（トークごとに1回払い）。「${e}」版は常に有料です。`,
    times: 'すべてのメッセージの日付と時刻はそのまま残ります。',
    over: (n, m, p) => `このトークは${n}件で、無料枠の${m}件を超えています。プレビューは無料、PDFは${p}からです。`,
    otherLanguages: 'このページの他の言語',
    a11y: { skip: '本文へスキップ', breadcrumb: 'パンくずリスト', mainNav: 'メインナビゲーション', menu: 'メニュー' },
  },
  ko: {
    limits: (m, s, p, e) => `메시지 ${m}개 또는 스크린샷 ${s}장까지 무료. 더 긴 대화는 무료 미리보기 후 ${p}부터, 대화당 1회 결제입니다. '${e}' 버전은 항상 유료입니다.`,
    times: '모든 메시지의 날짜와 시간이 그대로 유지됩니다.',
    over: (n, m, p) => `이 대화는 메시지가 ${n}개로 무료 한도 ${m}개를 넘습니다. 미리보기는 무료이고 PDF는 ${p}부터입니다.`,
    otherLanguages: '이 페이지의 다른 언어',
    a11y: { skip: '본문으로 건너뛰기', breadcrumb: '현재 위치 경로', mainNav: '주 메뉴', menu: '메뉴' },
  },
  th: {
    limits: (m, s, p, e) => `ฟรีสูงสุด ${m} ข้อความ หรือภาพหน้าจอ ${s} ภาพ แชทที่ยาวกว่านั้นดูตัวอย่างฟรี แล้วเริ่มต้น ${p} จ่ายครั้งเดียวต่อแชท ฉบับ${e}เป็นแบบเสียเงินเสมอ`,
    times: 'ทุกข้อความคงวันที่และเวลาไว้ครบ',
    over: (n, m, p) => `แชทนี้มี ${n} ข้อความ เกินโควตาฟรี ${m} ข้อความ ดูตัวอย่างได้ฟรี ส่วน PDF เริ่มต้น ${p}`,
    otherLanguages: 'หน้านี้ในภาษาอื่น',
    a11y: { skip: 'ข้ามไปยังเนื้อหา', breadcrumb: 'เส้นทางนำทาง', mainNav: 'เมนูหลัก', menu: 'เมนู' },
  },
  'zh-tw': {
    limits: (m, s, p, e) => `最多 ${m} 則訊息或 ${s} 張截圖免費。更長的聊天記錄可先免費預覽，之後 ${p} 起，每份聊天記錄一次付費。「${e}」版一律付費。`,
    times: '每則訊息都保留日期與時間。',
    over: (n, m, p) => `這份聊天記錄有 ${n} 則訊息，超過免費的 ${m} 則。預覽免費，PDF 從 ${p} 起。`,
    otherLanguages: '本頁的其他語言版本',
    a11y: { skip: '跳到主要內容', breadcrumb: '導覽路徑', mainNav: '主選單', menu: '選單' },
  },
  ar: {
    limits: (m, s, p, e) => `مجاني حتى ${m} رسالة أو ${s} لقطات شاشة. المحادثات الأطول: معاينة مجانية ثم ابتداءً من ${p}، دفعة واحدة لكل محادثة. نسخة «${e}» مدفوعة دائمًا.`,
    times: 'تحتفظ كل رسالة بتاريخها ووقتها.',
    over: (n, m, p) => `تحتوي هذه المحادثة على ${n} رسالة، أي أكثر من ${m} المجانية. المعاينة مجانية، وملف PDF يبدأ من ${p}.`,
    otherLanguages: 'هذه الصفحة بلغات أخرى',
    a11y: { skip: 'انتقل إلى المحتوى', breadcrumb: 'مسار التنقل', mainNav: 'التنقل الرئيسي', menu: 'القائمة' },
  },
  id: {
    limits: (m, s, p, e) => `Gratis hingga ${m} pesan atau ${s} tangkapan layar. Obrolan lebih panjang: pratinjau gratis, lalu mulai ${p}, sekali bayar per obrolan. Edisi ${e} selalu berbayar.`,
    times: 'Setiap pesan mempertahankan tanggal dan jamnya.',
    over: (n, m, p) => `Obrolan ini berisi ${n} pesan, melebihi batas gratis ${m} pesan. Pratinjau gratis; PDF mulai ${p}.`,
    otherLanguages: 'Halaman ini dalam bahasa lain',
    a11y: { skip: 'Lewati ke konten', breadcrumb: 'Navigasi remah roti', mainNav: 'Navigasi utama', menu: 'Menu' },
  },
  tr: {
    limits: (m, s, p, e) => `${m} mesaja veya ${s} ekran görüntüsüne kadar ücretsiz. Daha uzun sohbetlerde ücretsiz önizleme, sonra ${p}’dan başlayan fiyatlarla, sohbet başına tek seferlik ödeme. ${e} sürümü her zaman ücretlidir.`,
    times: 'Her mesaj tarih ve saatini korur.',
    over: (n, m, p) => `Bu sohbet ${n} mesaj içeriyor, ücretsiz ${m} mesaj sınırını aşıyor. Önizleme ücretsiz; PDF ${p}’dan başlıyor.`,
    otherLanguages: 'Bu sayfa diğer dillerde',
    a11y: { skip: 'İçeriğe geç', breadcrumb: 'Sayfa yolu', mainNav: 'Ana gezinme', menu: 'Menü' },
  },
};
