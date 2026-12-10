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

/** Words around the edition cards in the converter, once a chat is loaded. */
export interface BuyStrings {
  /** Label of a paid button. `price` is already formatted. */
  pay: (price: string) => string;
  /** Badge on the edition we suggest. */
  recommended: string;
  /** Next to the buttons. Must say no more than the refund policy (lib/i18n/legal.ts). */
  guarantee: string;
  /** The export has no photos: the photo edition is hidden. */
  noPhotos: string;
  /** Summary of the folded options (whose side, dates). */
  options: string;
  /** Title over the first messages shown in the page. */
  previewTitle: string;
  /** Under them. `count` is already formatted. */
  more: (count: string) => string;
}

export const buy: Record<Locale, BuyStrings> = {
  es: {
    pay: (p) => `Pagar ${p}`,
    recommended: 'Recomendado',
    guarantee: 'Reembolso en 14 días si el PDF no se genera o tiene algún problema.',
    noPhotos: 'Esta exportación no incluye fotos, así que ocultamos la edición con fotos. Para incluirlas, vuelve a exportar el chat con archivos multimedia.',
    options: 'Opciones: tus mensajes a la derecha, fechas',
    previewTitle: 'Inicio de tu PDF',
    more: (n) => `+ ${n} mensajes más en el PDF completo`,
  },
  pt: {
    pay: (p) => `Pagar ${p}`,
    recommended: 'Recomendado',
    guarantee: 'Reembolso em até 14 dias se o PDF não for gerado ou tiver algum problema.',
    noPhotos: 'Esta exportação não tem fotos, então ocultamos a edição com fotos. Para incluí-las, exporte a conversa de novo com mídia.',
    options: 'Opções: suas mensagens à direita, datas',
    previewTitle: 'Início do seu PDF',
    more: (n) => `+ ${n} mensagens no PDF completo`,
  },
  it: {
    pay: (p) => `Paga ${p}`,
    recommended: 'Consigliato',
    guarantee: 'Rimborso entro 14 giorni se il PDF non viene generato o ha un problema.',
    noPhotos: 'Questa esportazione non contiene foto, quindi l’edizione con foto è nascosta. Per includerle, esporta di nuovo la chat con i media.',
    options: 'Opzioni: i tuoi messaggi a destra, date',
    previewTitle: 'Inizio del tuo PDF',
    more: (n) => `+ altri ${n} messaggi nel PDF completo`,
  },
  fr: {
    pay: (p) => `Payer ${p}`,
    recommended: 'Recommandé',
    guarantee: 'Remboursé sous 14 jours si votre PDF ne se génère pas ou présente un problème.',
    noPhotos: 'Cet export ne contient pas de photos : la version avec photos est masquée. Pour les inclure, exportez à nouveau la conversation avec les médias.',
    options: 'Options : vos messages à droite, période',
    previewTitle: 'Début de votre PDF',
    more: (n) => `+ ${n} autres messages dans le PDF complet`,
  },
  de: {
    pay: (p) => `${p} bezahlen`,
    recommended: 'Empfohlen',
    guarantee: 'Geld zurück innerhalb von 14 Tagen, wenn das PDF nicht erstellt wird oder ein Problem hat.',
    noPhotos: 'Dieser Export enthält keine Fotos, daher ist die Edition mit Fotos ausgeblendet. Um sie einzuschließen, exportiere den Chat erneut mit Medien.',
    options: 'Optionen: deine Nachrichten rechts, Zeitraum',
    previewTitle: 'Anfang deines PDFs',
    more: (n) => `+ ${n} weitere Nachrichten im vollständigen PDF`,
  },
  en: {
    pay: (p) => `Pay ${p}`,
    recommended: 'Recommended',
    guarantee: 'Refund within 14 days if your PDF cannot be created or has a problem.',
    noPhotos: 'This export has no photos, so the photo edition is hidden. To include them, export the chat again with media.',
    options: 'Options: your side of the chat, dates',
    previewTitle: 'Start of your PDF',
    more: (n) => `+ ${n} more messages in the full PDF`,
  },
  ja: {
    pay: (p) => `${p}を支払う`,
    recommended: 'おすすめ',
    guarantee: 'PDFが作成できない、または問題がある場合は14日以内なら返金します。',
    noPhotos: 'このエクスポートには写真が含まれていないため、写真付き版は表示していません。写真を含めるには、メディア付きでもう一度エクスポートしてください。',
    options: 'オプション：自分のメッセージを右側に、期間',
    previewTitle: 'PDFの冒頭',
    more: (n) => `完全版PDFにはさらに${n}件のメッセージ`,
  },
  ko: {
    pay: (p) => `${p} 결제`,
    recommended: '추천',
    guarantee: 'PDF를 만들 수 없거나 문제가 있으면 14일 이내 환불해 드립니다.',
    noPhotos: '이 내보내기에는 사진이 없어 사진 포함 버전을 숨겼습니다. 사진을 넣으려면 미디어를 포함해 다시 내보내세요.',
    options: '옵션: 내 메시지를 오른쪽에, 기간',
    previewTitle: 'PDF 첫 부분',
    more: (n) => `전체 PDF에 메시지 ${n}개 더`,
  },
  th: {
    pay: (p) => `ชำระ ${p}`,
    recommended: 'แนะนำ',
    guarantee: 'คืนเงินภายใน 14 วัน หากสร้าง PDF ไม่ได้หรือมีปัญหา',
    noPhotos: 'ไฟล์ส่งออกนี้ไม่มีรูปภาพ จึงซ่อนฉบับมีรูปไว้ หากต้องการรูป ให้ส่งออกแชทใหม่พร้อมสื่อ',
    options: 'ตัวเลือก: ข้อความของคุณอยู่ทางขวา, ช่วงวันที่',
    previewTitle: 'ส่วนต้นของ PDF',
    more: (n) => `อีก ${n} ข้อความใน PDF ฉบับเต็ม`,
  },
  'zh-tw': {
    pay: (p) => `支付 ${p}`,
    recommended: '推薦',
    guarantee: '若無法建立 PDF 或有問題，14 天內可退款。',
    noPhotos: '此匯出檔沒有照片，因此隱藏了含照片版。若要包含照片，請重新匯出並附上媒體。',
    options: '選項：您的訊息顯示在右側、期間',
    previewTitle: '您的 PDF 開頭',
    more: (n) => `完整 PDF 還有 ${n} 則訊息`,
  },
  ar: {
    pay: (p) => `ادفع ${p}`,
    recommended: 'موصى به',
    guarantee: 'استرداد المبلغ خلال 14 يوماً إذا تعذّر إنشاء ملف PDF أو كانت فيه مشكلة.',
    noPhotos: 'لا يحتوي هذا التصدير على صور، لذا أخفينا نسخة الصور. لإضافتها، صدّر المحادثة مرة أخرى مع الوسائط.',
    options: 'خيارات: من أنت، الفترة',
    previewTitle: 'بداية ملف PDF',
    more: (n) => `+ ${n} رسالة أخرى في الملف الكامل`,
  },
  id: {
    pay: (p) => `Bayar ${p}`,
    recommended: 'Disarankan',
    guarantee: 'Uang kembali dalam 14 hari jika PDF tidak dapat dibuat atau bermasalah.',
    noPhotos: 'Ekspor ini tidak berisi foto, jadi edisi dengan foto disembunyikan. Untuk menyertakannya, ekspor ulang obrolan dengan media.',
    options: 'Opsi: pesan Anda di kanan, rentang tanggal',
    previewTitle: 'Awal PDF Anda',
    more: (n) => `+ ${n} pesan lagi di PDF lengkap`,
  },
  tr: {
    pay: (p) => `${p} öde`,
    recommended: 'Önerilen',
    guarantee: 'PDF oluşturulamazsa veya sorun çıkarsa 14 gün içinde iade.',
    noPhotos: 'Bu dışa aktarmada fotoğraf yok, bu yüzden fotoğraflı sürüm gizlendi. Fotoğrafları eklemek için sohbeti medyayla birlikte yeniden dışa aktarın.',
    options: 'Seçenekler: mesajlarınız sağda, tarih aralığı',
    previewTitle: 'PDF’inizin başı',
    more: (n) => `Tam PDF’te ${n} mesaj daha`,
  },
};
