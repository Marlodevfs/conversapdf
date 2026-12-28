import { siteConfig, type Locale } from '@/config/site';

/**
 * Short, plain statements shown around the file drop zone, before anything is
 * imported: what is free, what is not, and that dates and times are kept.
 * The "everything stays in your browser" line is `ui(locale).hero.privacy`.
 */
export interface TrustStrings {
  /** The promise under the file button, in a few words. */
  local: string;
  /** Button under the file picker: loads a short made-up chat to show the tool at work. */
  sample: string;
  /** What is free and the one price for the rest, in a sentence or two. `price` is already formatted. */
  limits: (screenshots: number, price: string, proof: string) => string;
  /** Timestamps are kept on every message. */
  times: string;
  /** Foot of the upload card. `messages` is the free photo limit, null without a photo edition. */
  prices: (screenshots: number, messages: number | null, price: string, proof: string) => string;
  /** Over the free text download of a loaded chat. `count` is already formatted. */
  over: (count: string) => string;
  /** Label of the "same page in other languages" links. */
  otherLanguages: string;
  /** On the sample chat, where the evidence edition is free: said so, with the price of a real file. */
  sampleFree: string;
  yourFiles: (price: string) => string;
  /** What one payment covers, on the pricing card. */
  scope: string;
  /** Drop zone of the WhatsApp analyzer. */
  whatsappHint: string;
  /** Accessibility labels: skip link, breadcrumb and main navigation landmarks. */
  a11y: { skip: string; breadcrumb: string; mainNav: string; menu: string };
}

export const trustEs: TrustStrings = {
    local: 'Tus mensajes nunca salen de tu dispositivo',
    sample: "Probar con un chat de ejemplo",
    limits: (s, p, e) => `El PDF de texto es gratis, sin límite de mensajes (capturas: gratis hasta ${s}). Con fotos y la versión ${e}: ${p}, pago único por chat.`,
    times: 'Cada mensaje conserva su fecha y hora.',
    prices: (s, m, p, e) => `PDF de texto gratis.${m ? ` Fotos (más de ${m} mensajes) y versión ${e}: ${p} en un solo pago.` : ` Versión ${e}: ${p}.`} Capturas de pantalla: gratis hasta ${s} (máx. ${siteConfig.maxScreenshots}).`,
    over: (n) => `Tus ${n} mensajes están listos. El PDF de texto completo es gratis.`,
    otherLanguages: 'Esta página en otros idiomas',
    sampleFree: 'Gratis en el ejemplo',
    yourFiles: (p) => `${p} en tus archivos`,
    scope: 'Pago único para esta conversación, en este navegador.',
    whatsappHint: 'El .zip o .txt exportado desde WhatsApp',
    a11y: { skip: 'Saltar al contenido', breadcrumb: 'Ruta de navegación', mainNav: 'Navegación principal', menu: 'Menú' },
  };

export const trustPt: TrustStrings = {
    local: 'Suas mensagens nunca saem do seu aparelho',
    sample: "Testar com uma conversa de exemplo",
    limits: (s, p, e) => `O PDF de texto é grátis, sem limite de mensagens (capturas de tela: grátis até ${s}). Com fotos e a versão ${e}: ${p}, pagamento único por conversa.`,
    times: 'Cada mensagem mantém a data e a hora.',
    prices: (s, m, p, e) => `PDF de texto grátis.${m ? ` Fotos (acima de ${m} mensagens) e versão ${e}: ${p} em um único pagamento.` : ` Versão ${e}: ${p}.`} Capturas de tela: grátis até ${s} (máx. ${siteConfig.maxScreenshots}).`,
    over: (n) => `Suas ${n} mensagens estão prontas. O PDF de texto completo é grátis.`,
    otherLanguages: 'Esta página em outros idiomas',
    sampleFree: 'Grátis no exemplo',
    yourFiles: (p) => `${p} nos seus arquivos`,
    scope: 'Pagamento único para esta conversa, neste navegador.',
    whatsappHint: 'O .zip ou .txt exportado do WhatsApp',
    a11y: { skip: 'Ir para o conteúdo', breadcrumb: 'Trilha de navegação', mainNav: 'Navegação principal', menu: 'Menu' },
  };

export const trustIt: TrustStrings = {
    local: 'I tuoi messaggi non lasciano mai il tuo dispositivo',
    sample: "Prova con una chat di esempio",
    limits: (s, p, e) => `Il PDF di testo è gratis, senza limite di messaggi (screenshot: gratis fino a ${s}). Con le foto e la versione ${e}: ${p}, pagamento unico per chat.`,
    times: 'Ogni messaggio conserva data e ora.',
    prices: (s, m, p, e) => `PDF di testo gratis.${m ? ` Foto (oltre ${m} messaggi) e versione ${e}: ${p} con un solo pagamento.` : ` Versione ${e}: ${p}.`} Screenshot: gratis fino a ${s} (max ${siteConfig.maxScreenshots}).`,
    over: (n) => `I tuoi ${n} messaggi sono pronti. Il PDF di testo completo è gratis.`,
    otherLanguages: 'Questa pagina in altre lingue',
    sampleFree: 'Gratis sull’esempio',
    yourFiles: (p) => `${p} sui tuoi file`,
    scope: 'Pagamento unico per questa chat, in questo browser.',
    whatsappHint: 'Il .zip o .txt esportato da WhatsApp',
    a11y: { skip: 'Vai al contenuto', breadcrumb: 'Percorso di navigazione', mainNav: 'Navigazione principale', menu: 'Menu' },
  };

export const trustFr: TrustStrings = {
    local: 'Vos messages ne quittent jamais votre appareil',
    sample: "Tester avec un exemple",
    limits: (s, p, e) => `Le PDF texte est gratuit, sans limite de messages (captures d’écran : gratuit jusqu’à ${s}). Avec les photos et la version ${e} : ${p}, paiement unique par conversation.`,
    times: 'Chaque message garde sa date et son heure.',
    prices: (s, m, p, e) => `PDF texte gratuit.${m ? ` Photos (au-delà de ${m} messages) et version ${e} : ${p} en un seul paiement.` : ` Version ${e} : ${p}.`} Captures d’écran : gratuit jusqu’à ${s} (max ${siteConfig.maxScreenshots}).`,
    over: (n) => `Vos ${n} messages sont prêts. Le PDF texte complet est gratuit.`,
    otherLanguages: 'Cette page dans d’autres langues',
    sampleFree: 'Gratuit sur l’exemple',
    yourFiles: (p) => `${p} sur vos fichiers`,
    scope: 'Paiement unique pour cette conversation, dans ce navigateur.',
    whatsappHint: 'Le .zip ou .txt exporté depuis WhatsApp',
    a11y: { skip: 'Aller au contenu', breadcrumb: 'Fil d’Ariane', mainNav: 'Navigation principale', menu: 'Menu' },
  };

export const trustDe: TrustStrings = {
    local: 'Deine Nachrichten verlassen nie dein Gerät',
    sample: "Mit einem Beispiel-Chat testen",
    limits: (s, p, e) => `Das Text-PDF ist kostenlos, ohne Nachrichtenlimit (Screenshots: kostenlos bis ${s}). Mit Fotos und der Version „${e}“: ${p}, einmalige Zahlung pro Chat.`,
    times: 'Jede Nachricht behält Datum und Uhrzeit.',
    prices: (s, m, p, e) => `Text-PDF kostenlos.${m ? ` Fotos (ab mehr als ${m} Nachrichten) und Version „${e}“: ${p} in einer einzigen Zahlung.` : ` Version „${e}“: ${p}.`} Screenshots: kostenlos bis ${s} (max. ${siteConfig.maxScreenshots}).`,
    over: (n) => `Deine ${n} Nachrichten sind bereit. Das vollständige Text-PDF ist kostenlos.`,
    otherLanguages: 'Diese Seite in anderen Sprachen',
    sampleFree: 'Beim Beispiel kostenlos',
    yourFiles: (p) => `${p} für deine Dateien`,
    scope: 'Einmalige Zahlung für diesen Chat, in diesem Browser.',
    whatsappHint: 'Die aus WhatsApp exportierte .zip- oder .txt-Datei',
    a11y: { skip: 'Zum Inhalt springen', breadcrumb: 'Brotkrümelnavigation', mainNav: 'Hauptnavigation', menu: 'Menü' },
  };

export const trustEn: TrustStrings = {
    local: 'Your messages never leave your device',
    sample: "Try it with a sample chat",
    limits: (s, p, e) => `The text PDF is free, with no message limit (screenshots: free up to ${s}). With photos and the ${e} edition: ${p}, one-time payment per chat.`,
    times: 'Every message keeps its date and time.',
    prices: (s, m, p, e) => `Text PDF free.${m ? ` Photos (over ${m} messages) and the ${e} edition: ${p}, in one single payment.` : ` ${e} edition: ${p}.`} Screenshots: free up to ${s} (max ${siteConfig.maxScreenshots}).`,
    over: (n) => `Your ${n} messages are ready. The full text PDF is free.`,
    otherLanguages: 'This page in other languages',
    sampleFree: 'Free on the sample',
    yourFiles: (p) => `${p} on your files`,
    scope: 'One payment for this chat, in this browser.',
    whatsappHint: 'The .zip or .txt exported from WhatsApp',
    a11y: { skip: 'Skip to content', breadcrumb: 'Breadcrumb', mainNav: 'Main navigation', menu: 'Menu' },
  };

export const trustJa: TrustStrings = {
    local: 'メッセージが端末の外に送られることはありません',
    sample: "サンプルのトークで試す",
    limits: (s, p, e) => `テキストPDFはメッセージ数の制限なしで無料（スクリーンショットは${s}枚まで無料）。写真つきと「${e}」版は${p}、トークごとに1回払いです。`,
    times: 'すべてのメッセージの日付と時刻はそのまま残ります。',
    prices: (s, m, p, e) => `テキストPDFは無料。${m ? `写真（${m}件を超える場合）と「${e}」版は、まとめて1回の支払い${p}。` : `「${e}」版は${p}。`}スクリーンショットは${s}枚まで無料（最大${siteConfig.maxScreenshots}枚）。`,
    over: (n) => `${n}件のメッセージの準備ができました。全件のテキストPDFは無料です。`,
    otherLanguages: 'このページの他の言語',
    sampleFree: '見本は無料',
    yourFiles: (p) => `ご自身のファイルは${p}`,
    scope: 'このトークにつき1回払い。このブラウザで有効です。',
    whatsappHint: 'WhatsAppから書き出した.zipまたは.txt',
    a11y: { skip: '本文へスキップ', breadcrumb: 'パンくずリスト', mainNav: 'メインナビゲーション', menu: 'メニュー' },
  };

export const trustKo: TrustStrings = {
    local: '메시지는 기기 밖으로 전송되지 않습니다',
    sample: "예시 대화로 체험하기",
    limits: (s, p, e) => `텍스트 PDF는 메시지 수 제한 없이 무료입니다(스크린샷은 ${s}장까지 무료). 사진 포함 및 '${e}' 버전은 ${p}, 대화당 1회 결제입니다.`,
    times: '모든 메시지의 날짜와 시간이 그대로 유지됩니다.',
    prices: (s, m, p, e) => `텍스트 PDF는 무료입니다.${m ? ` 사진(메시지 ${m}개 초과)과 '${e}' 버전은 한 번의 결제 ${p}.` : ` '${e}' 버전은 ${p}.`} 스크린샷은 ${s}장까지 무료(최대 ${siteConfig.maxScreenshots}장)입니다.`,
    over: (n) => `메시지 ${n}개가 준비되었습니다. 전체 텍스트 PDF는 무료입니다.`,
    otherLanguages: '이 페이지의 다른 언어',
    sampleFree: '예시는 무료',
    yourFiles: (p) => `내 파일은 ${p}`,
    scope: '이 대화에 대한 1회 결제이며, 이 브라우저에 적용됩니다.',
    whatsappHint: 'WhatsApp에서 내보낸 .zip 또는 .txt',
    a11y: { skip: '본문으로 건너뛰기', breadcrumb: '현재 위치 경로', mainNav: '주 메뉴', menu: '메뉴' },
  };

export const trustTh: TrustStrings = {
    local: 'ข้อความของคุณไม่ถูกส่งออกจากอุปกรณ์',
    sample: "ลองด้วยแชทตัวอย่าง",
    limits: (s, p, e) => `PDF แบบข้อความฟรี ไม่จำกัดจำนวนข้อความ (ภาพหน้าจอฟรีไม่เกิน ${s} ภาพ) แบบพร้อมรูปภาพและฉบับ${e}ราคา ${p} จ่ายครั้งเดียวต่อแชท`,
    times: 'ทุกข้อความคงวันที่และเวลาไว้ครบ',
    prices: (s, m, p, e) => `PDF แบบข้อความฟรี${m ? ` รูปภาพ (เกิน ${m} ข้อความ) และฉบับ${e} จ่ายครั้งเดียว ${p}` : ` ฉบับ${e} ${p}`} ภาพหน้าจอฟรีไม่เกิน ${s} ภาพ (สูงสุด ${siteConfig.maxScreenshots})`,
    over: (n) => `${n} ข้อความของคุณพร้อมแล้ว PDF แบบข้อความฉบับเต็มฟรี`,
    otherLanguages: 'หน้านี้ในภาษาอื่น',
    sampleFree: 'ตัวอย่างฟรี',
    yourFiles: (p) => `ไฟล์ของคุณ ${p}`,
    scope: 'จ่ายครั้งเดียวสำหรับแชทนี้ ในเบราว์เซอร์นี้',
    whatsappHint: 'ไฟล์ .zip หรือ .txt ที่ส่งออกจาก WhatsApp',
    a11y: { skip: 'ข้ามไปยังเนื้อหา', breadcrumb: 'เส้นทางนำทาง', mainNav: 'เมนูหลัก', menu: 'เมนู' },
  };

export const trustZhTw: TrustStrings = {
    local: '您的訊息絕不離開您的裝置',
    sample: "用範例聊天記錄試試看",
    limits: (s, p, e) => `文字版 PDF 免費，不限訊息數量（截圖 ${s} 張以內免費）。含照片版與「${e}」：${p}，每份聊天記錄一次付費。`,
    times: '每則訊息都保留日期與時間。',
    prices: (s, m, p, e) => `文字版 PDF 免費。${m ? `照片（超過 ${m} 則訊息）與「${e}」：一次付費 ${p}。` : `「${e}」：${p}。`}截圖 ${s} 張以內免費（最多 ${siteConfig.maxScreenshots} 張）。`,
    over: (n) => `你的 ${n} 則訊息已準備好。完整的文字版 PDF 免費。`,
    otherLanguages: '本頁的其他語言版本',
    sampleFree: '範例免費',
    yourFiles: (p) => `您的檔案 ${p}`,
    scope: '此聊天記錄一次付費，於此瀏覽器有效。',
    whatsappHint: '從 WhatsApp 匯出的 .zip 或 .txt',
    a11y: { skip: '跳到主要內容', breadcrumb: '導覽路徑', mainNav: '主選單', menu: '選單' },
  };

export const trustAr: TrustStrings = {
    local: 'رسائلك لا تغادر جهازك أبدًا',
    sample: "جرّب بمحادثة نموذجية",
    limits: (s, p, e) => `ملف PDF النصي مجاني بلا حد لعدد الرسائل (لقطات الشاشة: مجانًا حتى ${s}). مع الصور ونسخة «${e}»: ${p}، دفعة واحدة لكل محادثة.`,
    times: 'تحتفظ كل رسالة بتاريخها ووقتها.',
    prices: (s, m, p, e) => `ملف PDF النصي مجاني.${m ? ` الصور (أكثر من ${m} رسالة) ونسخة «${e}»: ${p} بدفعة واحدة.` : ` نسخة «${e}»: ${p}.`} لقطات الشاشة: مجانًا حتى ${s} (بحد أقصى ${siteConfig.maxScreenshots}).`,
    over: (n) => `رسائلك البالغ عددها ${n} جاهزة. ملف PDF النصي الكامل مجاني.`,
    otherLanguages: 'هذه الصفحة بلغات أخرى',
    sampleFree: 'مجاني على المثال',
    yourFiles: (p) => `${p} على ملفاتك`,
    scope: 'دفعة واحدة لهذه المحادثة، في هذا المتصفح.',
    whatsappHint: 'ملف ‎.zip أو ‎.txt المُصدَّر من واتساب',
    a11y: { skip: 'انتقل إلى المحتوى', breadcrumb: 'مسار التنقل', mainNav: 'التنقل الرئيسي', menu: 'القائمة' },
  };

export const trustId: TrustStrings = {
    local: 'Pesan Anda tidak pernah meninggalkan perangkat Anda',
    sample: "Coba dengan obrolan contoh",
    limits: (s, p, e) => `PDF teks gratis, tanpa batas pesan (tangkapan layar: gratis hingga ${s}). Dengan foto dan edisi ${e}: ${p}, sekali bayar per obrolan.`,
    times: 'Setiap pesan mempertahankan tanggal dan jamnya.',
    prices: (s, m, p, e) => `PDF teks gratis.${m ? ` Foto (lebih dari ${m} pesan) dan edisi ${e}: ${p}, sekali bayar.` : ` Edisi ${e}: ${p}.`} Tangkapan layar: gratis hingga ${s} (maks. ${siteConfig.maxScreenshots}).`,
    over: (n) => `${n} pesan Anda sudah siap. PDF teks lengkap gratis.`,
    otherLanguages: 'Halaman ini dalam bahasa lain',
    sampleFree: 'Gratis untuk contoh',
    yourFiles: (p) => `${p} untuk file Anda`,
    scope: 'Sekali bayar untuk obrolan ini, di browser ini.',
    whatsappHint: 'File .zip atau .txt yang diekspor dari WhatsApp',
    a11y: { skip: 'Lewati ke konten', breadcrumb: 'Navigasi remah roti', mainNav: 'Navigasi utama', menu: 'Menu' },
  };

export const trustTr: TrustStrings = {
    local: 'Mesajlarınız cihazınızdan asla çıkmaz',
    sample: "Örnek bir sohbetle deneyin",
    limits: (s, p, e) => `Metin PDF’i ücretsizdir, mesaj sınırı yoktur (ekran görüntüleri: ${s} adede kadar ücretsiz). Fotoğraflı PDF ve ${e} sürümü: sohbet başına tek seferlik ${p}.`,
    times: 'Her mesaj tarih ve saatini korur.',
    prices: (s, m, p, e) => `Metin PDF’i ücretsiz.${m ? ` Fotoğraflar (${m} mesajdan fazlası) ve ${e} sürümü: tek ödemeyle ${p}.` : ` ${e} sürümü: ${p}.`} Ekran görüntüleri: ${s} adede kadar ücretsiz (en fazla ${siteConfig.maxScreenshots}).`,
    over: (n) => `${n} mesajınız hazır. Metin PDF’inin tamamı ücretsiz.`,
    otherLanguages: 'Bu sayfa diğer dillerde',
    sampleFree: 'Örnekte ücretsiz',
    yourFiles: (p) => `Kendi dosyalarınızda ${p}`,
    scope: 'Bu sohbet için tek ödeme, bu tarayıcıda.',
    whatsappHint: 'WhatsApp’tan dışa aktarılan .zip veya .txt',
    a11y: { skip: 'İçeriğe geç', breadcrumb: 'Sayfa yolu', mainNav: 'Ana gezinme', menu: 'Menü' },
  };

export const trust: Record<Locale, TrustStrings> = {
  es: trustEs,
  pt: trustPt,
  it: trustIt,
  fr: trustFr,
  de: trustDe,
  en: trustEn,
  ja: trustJa,
  ko: trustKo,
  th: trustTh,
  'zh-tw': trustZhTw,
  ar: trustAr,
  id: trustId,
  tr: trustTr,
};

/** Words around the edition cards in the converter, once a chat is loaded. */
export interface BuyStrings {
  /** Title over the one offer: a single payment unlocks every version. */
  bundle: string;
  /** Once paid: every version can be downloaded. */
  unlocked: string;
  /** Label of the buy button: the outcome, then the price. `price` is already formatted. */
  unlock: (price: string) => string;
  /** Title of the offer for a chat: what this file becomes. `count` is already formatted. */
  title: (count: string) => string;
  /** The same for screenshots. */
  shotsTitle: (count: string) => string;
  /** Three short lines under the buy button of the purchase dialog. Each must stay true. */
  reassure: [string, string, string];
  /** After a reload by the payment page, once the chat is back. */
  restored: string;
  /** Next to the buttons. Must say no more than the refund policy (lib/i18n/legal.ts). */
  guarantee: string;
  /** The export has no photos: the photo edition is hidden. */
  noPhotos: string;
  /** Summary of the folded options (whose side, dates). */
  options: string;
  /** Checkbox in the options: phone numbers hidden in the PDF except their last two digits. */
  hidePhones: string;
  /** Title over the first messages shown in the page. */
  previewTitle: string;
  /** Under them. `count` is already formatted. */
  more: (count: string) => string;
  /** After a download: asks for an honest word, by email. */
  review: string;
  reviewCta: string;
}

export const buyEs: BuyStrings = {
    bundle: "Un solo pago, todas las versiones",
    unlocked: "Todo está desbloqueado: descarga la versión que quieras, tantas veces como quieras.",
    unlock: (p) => `Descargar mi PDF — ${p}`,
    title: (n) => `Tu PDF completo: ${n} mensajes`,
    shotsTitle: (n) => `Tu PDF: ${n} capturas`,
    reassure: ["Pago único, sin suscripción", "Procesado en tu navegador: ningún archivo se envía a un servidor", "Descarga inmediata tras el pago"],
    restored: "Pago recibido. Recuperamos tu chat: el PDF se está creando.",
    guarantee: `Reembolso en 14 días, sea cual sea el motivo.`,
    noPhotos: 'Esta exportación no incluye fotos, así que ocultamos la edición con fotos. Para incluirlas, vuelve a exportar el chat con archivos multimedia.',
    options: 'Opciones: tus mensajes a la derecha, fechas, teléfonos',
    hidePhones: 'Ocultar los números de teléfono en el PDF',
    previewTitle: 'Inicio de tu PDF',
    more: (n) => `+ ${n} mensajes más en el PDF completo`,
    review: "¿Te ha servido este PDF? Tu opinión cuenta.",
    reviewCta: "Dar mi opinión",
  };

export const buyPt: BuyStrings = {
    bundle: "Um único pagamento, todas as versões",
    unlocked: "Tudo liberado: baixe a versão que quiser, quantas vezes quiser.",
    unlock: (p) => `Baixar meu PDF — ${p}`,
    title: (n) => `Seu PDF completo: ${n} mensagens`,
    shotsTitle: (n) => `Seu PDF: ${n} capturas`,
    reassure: ["Pagamento único, sem assinatura", "Processado no seu navegador: nenhum arquivo é enviado a um servidor", "Download imediato após o pagamento"],
    restored: "Pagamento recebido. Recuperamos sua conversa: o PDF está sendo criado.",
    guarantee: `Reembolso em até 14 dias, seja qual for o motivo.`,
    noPhotos: 'Esta exportação não tem fotos, então ocultamos a edição com fotos. Para incluí-las, exporte a conversa de novo com mídia.',
    options: 'Opções: suas mensagens à direita, datas, telefones',
    hidePhones: 'Ocultar os números de telefone no PDF',
    previewTitle: 'Início do seu PDF',
    more: (n) => `+ ${n} mensagens no PDF completo`,
    review: "Este PDF ajudou você? Sua opinião conta.",
    reviewCta: "Dar minha opinião",
  };

export const buyIt: BuyStrings = {
    bundle: "Un solo pagamento, tutte le versioni",
    unlocked: "Tutto sbloccato: scarica la versione che vuoi, tutte le volte che vuoi.",
    unlock: (p) => `Scarica il mio PDF — ${p}`,
    title: (n) => `Il tuo PDF completo: ${n} messaggi`,
    shotsTitle: (n) => `Il tuo PDF: ${n} screenshot`,
    reassure: ["Pagamento unico, nessun abbonamento", "Elaborato nel tuo browser: nessun file inviato a un server", "Download immediato dopo il pagamento"],
    restored: "Pagamento ricevuto. Abbiamo recuperato la chat: il PDF è in preparazione.",
    guarantee: `Rimborso entro 14 giorni, qualunque sia il motivo.`,
    noPhotos: 'Questa esportazione non contiene foto, quindi l’edizione con foto è nascosta. Per includerle, esporta di nuovo la chat con i media.',
    options: 'Opzioni: i tuoi messaggi a destra, date, numeri di telefono',
    hidePhones: 'Nascondi i numeri di telefono nel PDF',
    previewTitle: 'Inizio del tuo PDF',
    more: (n) => `+ altri ${n} messaggi nel PDF completo`,
    review: "Questo PDF ti è stato utile? La tua opinione conta.",
    reviewCta: "Lascia un’opinione",
  };

export const buyFr: BuyStrings = {
    bundle: "Un seul paiement, toutes les versions",
    unlocked: "Tout est débloqué : téléchargez la version que vous voulez, autant de fois que vous voulez.",
    unlock: (p) => `Télécharger mon PDF — ${p}`,
    title: (n) => `Votre PDF complet : ${n} messages`,
    shotsTitle: (n) => `Votre PDF : ${n} captures d’écran`,
    reassure: ["Paiement unique, sans abonnement", "Traitement local dans votre navigateur : aucun fichier envoyé sur un serveur", "Téléchargement immédiat après le paiement"],
    restored: "Paiement reçu. Votre conversation a été récupérée : le PDF est en cours de création.",
    guarantee: `Remboursé sous 14 jours, quelle que soit la raison.`,
    noPhotos: 'Cet export ne contient pas de photos : la version avec photos est masquée. Pour les inclure, exportez à nouveau la conversation avec les médias.',
    options: 'Options : vos messages à droite, période, numéros de téléphone',
    hidePhones: 'Masquer les numéros de téléphone dans le PDF',
    previewTitle: 'Début de votre PDF',
    more: (n) => `+ ${n} autres messages dans le PDF complet`,
    review: "Ce PDF vous a aidé ? Votre avis compte.",
    reviewCta: "Donner mon avis",
  };

export const buyDe: BuyStrings = {
    bundle: "Eine Zahlung, alle Versionen",
    unlocked: "Alles freigeschaltet: Lade die Version herunter, die du willst, so oft du willst.",
    unlock: (p) => `Mein PDF herunterladen — ${p}`,
    title: (n) => `Dein vollständiges PDF: ${n} Nachrichten`,
    shotsTitle: (n) => `Dein PDF: ${n} Screenshots`,
    reassure: ["Einmalige Zahlung, kein Abo", "Verarbeitung in deinem Browser: keine Datei wird an einen Server gesendet", "Sofortiger Download nach der Zahlung"],
    restored: "Zahlung erhalten. Dein Chat wurde wiederhergestellt: das PDF wird erstellt.",
    guarantee: `Geld zurück innerhalb von 14 Tagen, egal aus welchem Grund.`,
    noPhotos: 'Dieser Export enthält keine Fotos, daher ist die Edition mit Fotos ausgeblendet. Um sie einzuschließen, exportiere den Chat erneut mit Medien.',
    options: 'Optionen: deine Nachrichten rechts, Zeitraum, Telefonnummern',
    hidePhones: 'Telefonnummern im PDF verbergen',
    previewTitle: 'Anfang deines PDFs',
    more: (n) => `+ ${n} weitere Nachrichten im vollständigen PDF`,
    review: "Hat dir dieses PDF geholfen? Deine Meinung zählt.",
    reviewCta: "Feedback geben",
  };

export const buyEn: BuyStrings = {
    bundle: "One payment, every version",
    unlocked: "Everything is unlocked: download the version you want, as many times as you want.",
    unlock: (p) => `Download my PDF — ${p}`,
    title: (n) => `Your full PDF: ${n} messages`,
    shotsTitle: (n) => `Your PDF: ${n} screenshots`,
    reassure: ["One-time payment, no subscription", "Processed in your browser: no file is sent to a server", "Instant download after payment"],
    restored: "Payment received. Your chat was restored: the PDF is being created.",
    guarantee: `14-day refund, whatever the reason.`,
    noPhotos: 'This export has no photos, so the photo edition is hidden. To include them, export the chat again with media.',
    options: 'Options: your side of the chat, dates, phone numbers',
    hidePhones: 'Hide phone numbers in the PDF',
    previewTitle: 'Start of your PDF',
    more: (n) => `+ ${n} more messages in the full PDF`,
    review: "Did this PDF help? Your feedback matters.",
    reviewCta: "Give feedback",
  };

export const buyJa: BuyStrings = {
    bundle: "1回のお支払いで、すべての版",
    unlocked: "すべてロック解除されました。好きな版を何度でもダウンロードできます。",
    unlock: (p) => `PDFをダウンロード — ${p}`,
    title: (n) => `完全版PDF：${n}件のメッセージ`,
    shotsTitle: (n) => `PDF：スクリーンショット${n}枚`,
    reassure: ["1回払い、サブスクなし", "ブラウザ内で処理：ファイルはサーバーに送信されません", "支払い後すぐにダウンロード"],
    restored: "お支払いを確認しました。トークを復元し、PDFを作成しています。",
    guarantee: `14日以内なら、理由を問わず返金します。`,
    noPhotos: 'このエクスポートには写真が含まれていないため、写真付き版は表示していません。写真を含めるには、メディア付きでもう一度エクスポートしてください。',
    options: 'オプション：自分のメッセージを右側に、期間、電話番号',
    hidePhones: 'PDFで電話番号を隠す',
    previewTitle: 'PDFの冒頭',
    more: (n) => `完全版PDFにはさらに${n}件のメッセージ`,
    review: "このPDFはお役に立ちましたか？ご感想をお聞かせください。",
    reviewCta: "感想を送る",
  };

export const buyKo: BuyStrings = {
    bundle: "한 번 결제로 모든 버전",
    unlocked: "모두 잠금 해제되었습니다. 원하는 버전을 몇 번이든 다운로드하세요.",
    unlock: (p) => `PDF 다운로드 — ${p}`,
    title: (n) => `전체 PDF: 메시지 ${n}개`,
    shotsTitle: (n) => `PDF: 스크린샷 ${n}장`,
    reassure: ["1회 결제, 구독 없음", "브라우저에서 처리: 서버로 파일을 보내지 않습니다", "결제 후 바로 다운로드"],
    restored: "결제가 확인되었습니다. 대화를 복구했고 PDF를 만드는 중입니다.",
    guarantee: `14일 이내에는 이유를 불문하고 환불해 드립니다.`,
    noPhotos: '이 내보내기에는 사진이 없어 사진 포함 버전을 숨겼습니다. 사진을 넣으려면 미디어를 포함해 다시 내보내세요.',
    options: '옵션: 내 메시지를 오른쪽에, 기간, 전화번호',
    hidePhones: 'PDF에서 전화번호 가리기',
    previewTitle: 'PDF 첫 부분',
    more: (n) => `전체 PDF에 메시지 ${n}개 더`,
    review: "이 PDF가 도움이 되었나요? 의견을 들려주세요.",
    reviewCta: "의견 보내기",
  };

export const buyTh: BuyStrings = {
    bundle: "จ่ายครั้งเดียว ได้ทุกฉบับ",
    unlocked: "ปลดล็อกทั้งหมดแล้ว ดาวน์โหลดฉบับที่ต้องการได้กี่ครั้งก็ได้",
    unlock: (p) => `ดาวน์โหลด PDF — ${p}`,
    title: (n) => `PDF ฉบับเต็ม: ${n} ข้อความ`,
    shotsTitle: (n) => `PDF: ภาพหน้าจอ ${n} ภาพ`,
    reassure: ["จ่ายครั้งเดียว ไม่มีการสมัครสมาชิก", "ประมวลผลในเบราว์เซอร์ของคุณ ไม่มีไฟล์ถูกส่งไปยังเซิร์ฟเวอร์", "ดาวน์โหลดได้ทันทีหลังชำระเงิน"],
    restored: "ได้รับการชำระเงินแล้ว กู้คืนแชทของคุณแล้ว กำลังสร้าง PDF",
    guarantee: `คืนเงินภายใน 14 วัน ไม่ว่าด้วยเหตุผลใด`,
    noPhotos: 'ไฟล์ส่งออกนี้ไม่มีรูปภาพ จึงซ่อนฉบับมีรูปไว้ หากต้องการรูป ให้ส่งออกแชทใหม่พร้อมสื่อ',
    options: 'ตัวเลือก: ข้อความของคุณอยู่ทางขวา, ช่วงวันที่ หมายเลขโทรศัพท์',
    hidePhones: 'ซ่อนหมายเลขโทรศัพท์ใน PDF',
    previewTitle: 'ส่วนต้นของ PDF',
    more: (n) => `อีก ${n} ข้อความใน PDF ฉบับเต็ม`,
    review: "PDF นี้มีประโยชน์ไหม ความคิดเห็นของคุณมีความหมาย",
    reviewCta: "ส่งความคิดเห็น",
  };

export const buyZhTw: BuyStrings = {
    bundle: "一次付費，所有版本",
    unlocked: "已全部解鎖：想下載哪個版本都可以，次數不限。",
    unlock: (p) => `下載我的 PDF — ${p}`,
    title: (n) => `完整 PDF：${n} 則訊息`,
    shotsTitle: (n) => `PDF：${n} 張截圖`,
    reassure: ["一次付費，無需訂閱", "在您的瀏覽器中處理：不會將任何檔案傳送到伺服器", "付款後立即下載"],
    restored: "已收到付款。已恢復您的聊天記錄，正在建立 PDF。",
    guarantee: `14 天內可退款，不問原因。`,
    noPhotos: '此匯出檔沒有照片，因此隱藏了含照片版。若要包含照片，請重新匯出並附上媒體。',
    options: '選項：您的訊息顯示在右側、期間、電話號碼',
    hidePhones: '在 PDF 中隱藏電話號碼',
    previewTitle: '您的 PDF 開頭',
    more: (n) => `完整 PDF 還有 ${n} 則訊息`,
    review: "這份 PDF 對您有幫助嗎？歡迎告訴我們。",
    reviewCta: "提供意見",
  };

export const buyAr: BuyStrings = {
    bundle: "دفعة واحدة، كل النسخ",
    unlocked: "تم فتح كل شيء: نزّل النسخة التي تريدها، مهما شئت من المرات.",
    unlock: (p) => `تنزيل ملف PDF — ${p}`,
    title: (n) => `ملف PDF الكامل: ${n} رسالة`,
    shotsTitle: (n) => `ملف PDF: ${n} لقطة شاشة`,
    reassure: ["دفعة واحدة، بلا اشتراك", "المعالجة داخل متصفحك: لا يُرسَل أي ملف إلى خادم", "تنزيل فوري بعد الدفع"],
    restored: "تم استلام الدفع. استعدنا محادثتك، ويجري الآن إنشاء ملف PDF.",
    guarantee: `استرداد المبلغ خلال 14 يوماً مهما كان السبب.`,
    noPhotos: 'لا يحتوي هذا التصدير على صور، لذا أخفينا نسخة الصور. لإضافتها، صدّر المحادثة مرة أخرى مع الوسائط.',
    options: 'خيارات: من أنت، الفترة، أرقام الهاتف',
    hidePhones: 'إخفاء أرقام الهاتف في ملف PDF',
    previewTitle: 'بداية ملف PDF',
    more: (n) => `+ ${n} رسالة أخرى في الملف الكامل`,
    review: "هل أفادك هذا الملف؟ رأيك يهمنا.",
    reviewCta: "أرسل رأيك",
  };

export const buyId: BuyStrings = {
    bundle: "Sekali bayar, semua edisi",
    unlocked: "Semua sudah terbuka: unduh edisi yang Anda mau, sesering yang Anda mau.",
    unlock: (p) => `Unduh PDF saya — ${p}`,
    title: (n) => `PDF lengkap Anda: ${n} pesan`,
    shotsTitle: (n) => `PDF Anda: ${n} tangkapan layar`,
    reassure: ["Sekali bayar, tanpa langganan", "Diproses di browser Anda: tidak ada file yang dikirim ke server", "Unduh langsung setelah pembayaran"],
    restored: "Pembayaran diterima. Obrolan Anda dipulihkan: PDF sedang dibuat.",
    guarantee: `Uang kembali dalam 14 hari, apa pun alasannya.`,
    noPhotos: 'Ekspor ini tidak berisi foto, jadi edisi dengan foto disembunyikan. Untuk menyertakannya, ekspor ulang obrolan dengan media.',
    options: 'Opsi: pesan Anda di kanan, rentang tanggal, nomor telepon',
    hidePhones: 'Sembunyikan nomor telepon di PDF',
    previewTitle: 'Awal PDF Anda',
    more: (n) => `+ ${n} pesan lagi di PDF lengkap`,
    review: "Apakah PDF ini membantu? Pendapat Anda berarti.",
    reviewCta: "Beri masukan",
  };

export const buyTr: BuyStrings = {
    bundle: "Tek ödeme, tüm sürümler",
    unlocked: "Her şeyin kilidi açıldı: istediğiniz sürümü istediğiniz kadar indirin.",
    unlock: (p) => `PDF’imi indir — ${p}`,
    title: (n) => `Tam PDF’iniz: ${n} mesaj`,
    shotsTitle: (n) => `PDF’iniz: ${n} ekran görüntüsü`,
    reassure: ["Tek seferlik ödeme, abonelik yok", "Tarayıcınızda işlenir: hiçbir dosya sunucuya gönderilmez", "Ödemeden hemen sonra indirme"],
    restored: "Ödeme alındı. Sohbetiniz geri yüklendi: PDF oluşturuluyor.",
    guarantee: `14 gün içinde, nedeni ne olursa olsun iade.`,
    noPhotos: 'Bu dışa aktarmada fotoğraf yok, bu yüzden fotoğraflı sürüm gizlendi. Fotoğrafları eklemek için sohbeti medyayla birlikte yeniden dışa aktarın.',
    options: 'Seçenekler: mesajlarınız sağda, tarih aralığı, telefon numaraları',
    hidePhones: 'PDF’te telefon numaralarını gizle',
    previewTitle: 'PDF’inizin başı',
    more: (n) => `Tam PDF’te ${n} mesaj daha`,
    review: "Bu PDF işinize yaradı mı? Görüşünüz önemli.",
    reviewCta: "Görüş bildir",
  };

export const buy: Record<Locale, BuyStrings> = {
  es: buyEs,
  pt: buyPt,
  it: buyIt,
  fr: buyFr,
  de: buyDe,
  en: buyEn,
  ja: buyJa,
  ko: buyKo,
  th: buyTh,
  'zh-tw': buyZhTw,
  ar: buyAr,
  id: buyId,
  tr: buyTr,
};

/** Shown instead of a bare error when the file is not a chat export: how to export it right. */
export interface ImportHelp {
  title: string;
  intro: string;
  steps: [string, string, string];
  link: string;
  /** The way out for someone who cannot export: the screenshots tool. */
  shots: string;
}

export const importHelpEs: ImportHelp = {
    title: "Este archivo no es una exportación de chat",
    intro: "Casi siempre basta con volver a exportar el chat desde WhatsApp:",
    steps: ["En WhatsApp, abre el chat, toca su nombre (iPhone) o ⋮ > Más (Android) y luego «Exportar chat».", "Elige «Adjuntar archivos» para un .zip con las fotos, o «Sin archivos» para un .txt más ligero.", "Guarda el archivo tal cual (sin descomprimirlo ni renombrarlo) y suéltalo aquí."],
    link: "Guía paso a paso",
    shots: "¿No puedes exportar el chat? Convierte capturas de pantalla en PDF",
  };

export const importHelpPt: ImportHelp = {
    title: "Este arquivo não é uma exportação de conversa",
    intro: "Quase sempre basta exportar a conversa de novo pelo WhatsApp:",
    steps: ["No WhatsApp, abra a conversa, toque no nome dela (iPhone) ou em ⋮ > Mais (Android) e depois em «Exportar conversa».", "Escolha «Anexar mídia» para um .zip com as fotos, ou «Sem mídia» para um .txt mais leve.", "Salve o arquivo como está (sem descompactar nem renomear) e solte-o aqui."],
    link: "Guia passo a passo",
    shots: "Não consegue exportar a conversa? Converta capturas de tela em PDF",
  };

export const importHelpIt: ImportHelp = {
    title: "Questo file non è un’esportazione di chat",
    intro: "Quasi sempre basta esportare di nuovo la chat da WhatsApp:",
    steps: ["In WhatsApp apri la chat, tocca il suo nome (iPhone) o ⋮ > Altro (Android), poi «Esporta chat».", "Scegli «Allega media» per un .zip con le foto, o «Senza media» per un .txt più leggero.", "Salva il file così com’è (senza estrarlo né rinominarlo) e trascinalo qui."],
    link: "Guida passo passo",
    shots: "Non riesci a esportare la chat? Converti gli screenshot in PDF",
  };

export const importHelpFr: ImportHelp = {
    title: "Ce fichier n’est pas un export de conversation",
    intro: "Le plus souvent, il suffit de réexporter la conversation depuis WhatsApp :",
    steps: ["Dans WhatsApp, ouvrez la conversation, touchez son nom (iPhone) ou ⋮ > Plus (Android), puis « Exporter la discussion ».", "Choisissez « Joindre les médias » pour un .zip avec les photos, ou « Sans médias » pour un .txt plus léger.", "Enregistrez le fichier tel quel (sans le décompresser ni le renommer) et déposez-le ici."],
    link: "Guide pas à pas",
    shots: "Impossible d’exporter la conversation ? Convertissez des captures d’écran en PDF",
  };

export const importHelpDe: ImportHelp = {
    title: "Diese Datei ist kein Chat-Export",
    intro: "Meist reicht es, den Chat in WhatsApp erneut zu exportieren:",
    steps: ["Öffne den Chat in WhatsApp, tippe auf seinen Namen (iPhone) oder ⋮ > Mehr (Android), dann auf „Chat exportieren“.", "Wähle „Medien anhängen“ für eine .zip mit Fotos oder „Ohne Medien“ für eine kleinere .txt.", "Speichere die Datei unverändert (nicht entpacken, nicht umbenennen) und zieh sie hierher."],
    link: "Schritt-für-Schritt-Anleitung",
    shots: "Export klappt nicht? Wandle Screenshots in ein PDF um",
  };

export const importHelpEn: ImportHelp = {
    title: "This file isn’t a chat export",
    intro: "Most of the time, exporting the chat again from WhatsApp fixes it:",
    steps: ["In WhatsApp, open the chat, tap its name (iPhone) or ⋮ > More (Android), then “Export chat”.", "Choose “Attach media” for a .zip with the photos, or “Without media” for a lighter .txt.", "Save the file as it is (don’t unzip or rename it) and drop it here."],
    link: "Step-by-step guide",
    shots: "Can’t export the chat? Turn screenshots into a PDF",
  };

export const importHelpJa: ImportHelp = {
    title: "このファイルはトークのエクスポートではありません",
    intro: "たいていは、アプリからトークをもう一度エクスポートすれば解決します：",
    steps: ["WhatsAppでトークを開き、名前（iPhone）または ⋮ > その他（Android）をタップし、「チャットをエクスポート」を選びます。LINEはトーク設定の「トーク履歴を送信」です。", "写真も入れるなら「メディアを添付」（.zip）、軽くするなら「メディアなし」（.txt）を選びます。", "ファイルは解凍や名前の変更をせず、そのままここにドロップしてください。"],
    link: "手順ガイド",
    shots: "エクスポートできない場合は、スクリーンショットをPDFに変換できます",
  };

export const importHelpKo: ImportHelp = {
    title: "이 파일은 대화 내보내기 파일이 아닙니다",
    intro: "대부분 앱에서 대화를 다시 내보내면 해결됩니다:",
    steps: ["카카오톡은 채팅방 설정 > 대화 내용 내보내기, WhatsApp은 대화 이름(iPhone) 또는 ⋮ > 더보기(Android) > 「채팅 내보내기」를 누르세요.", "WhatsApp에서는 사진까지 넣으려면 「미디어 첨부」(.zip), 가볍게 하려면 「미디어 없이」(.txt)를 고르세요.", "파일을 압축 해제하거나 이름을 바꾸지 말고 그대로 여기에 놓으세요."],
    link: "단계별 가이드",
    shots: "대화를 내보낼 수 없나요? 스크린샷을 PDF로 변환하세요",
  };

export const importHelpTh: ImportHelp = {
    title: "ไฟล์นี้ไม่ใช่ไฟล์ส่งออกแชท",
    intro: "ส่วนใหญ่แค่ส่งออกแชทใหม่จากแอปก็แก้ได้:",
    steps: ["LINE: เปิดแชท > เมนู > การตั้งค่า > ส่งออกประวัติแชท ส่วน WhatsApp: แตะชื่อแชท (iPhone) หรือ ⋮ > เพิ่มเติม (Android) > «ส่งออกแชท»", "ใน WhatsApp เลือก «แนบสื่อ» เพื่อได้ .zip พร้อมรูป หรือ «ไม่แนบสื่อ» เพื่อได้ .txt ที่เล็กกว่า", "บันทึกไฟล์ตามเดิม (อย่าแตกไฟล์หรือเปลี่ยนชื่อ) แล้ววางที่นี่"],
    link: "คู่มือทีละขั้นตอน",
    shots: "ส่งออกแชทไม่ได้ใช่ไหม แปลงภาพหน้าจอเป็น PDF แทนได้",
  };

export const importHelpZhTw: ImportHelp = {
    title: "這個檔案不是聊天記錄的匯出檔",
    intro: "大多數情況下，從 App 重新匯出聊天記錄就能解決：",
    steps: ["LINE：開啟聊天室 > 選單 > 設定 > 傳送聊天記錄。WhatsApp：點聊天名稱（iPhone）或 ⋮ > 更多（Android）>「匯出對話」。", "在 WhatsApp 中，選「附加媒體」會得到含照片的 .zip，選「不含媒體」會得到較小的 .txt。", "檔案請保持原樣（不要解壓縮或改名），直接拖曳到這裡。"],
    link: "逐步教學",
    shots: "無法匯出聊天記錄嗎？可以改用截圖轉成 PDF",
  };

export const importHelpAr: ImportHelp = {
    title: "هذا الملف ليس تصديراً لمحادثة",
    intro: "غالباً يكفي أن تصدّر المحادثة من جديد من واتساب:",
    steps: ["في واتساب، افتح المحادثة، واضغط على اسمها (آيفون) أو ⋮ > المزيد (أندرويد)، ثم «تصدير الدردشة».", "اختر «إرفاق الوسائط» للحصول على ملف ‎.zip‎ مع الصور، أو «بدون وسائط» لملف ‎.txt‎ أخف.", "احفظ الملف كما هو (دون فك ضغطه أو إعادة تسميته) ثم ضعه هنا."],
    link: "دليل خطوة بخطوة",
    shots: "لا يمكنك تصدير المحادثة؟ حوّل لقطات الشاشة إلى PDF",
  };

export const importHelpId: ImportHelp = {
    title: "File ini bukan ekspor obrolan",
    intro: "Biasanya cukup ekspor ulang obrolan dari WhatsApp:",
    steps: ["Di WhatsApp, buka obrolan, ketuk namanya (iPhone) atau ⋮ > Lainnya (Android), lalu «Ekspor chat».", "Pilih «Lampirkan media» untuk .zip berisi foto, atau «Tanpa media» untuk .txt yang lebih ringan.", "Simpan file apa adanya (jangan diekstrak atau diganti namanya) lalu letakkan di sini."],
    link: "Panduan langkah demi langkah",
    shots: "Tidak bisa mengekspor obrolan? Ubah tangkapan layar menjadi PDF",
  };

export const importHelpTr: ImportHelp = {
    title: "Bu dosya bir sohbet dışa aktarımı değil",
    intro: "Çoğu zaman sohbeti WhatsApp’tan yeniden dışa aktarmak yeterlidir:",
    steps: ["WhatsApp’ta sohbeti açın, adına (iPhone) veya ⋮ > Diğer (Android) dokunun, ardından «Sohbeti dışa aktar».", "Fotoğraflı bir .zip için «Medya ekle», daha hafif bir .txt için «Medya olmadan» seçin.", "Dosyayı olduğu gibi kaydedin (açmayın, adını değiştirmeyin) ve buraya bırakın."],
    link: "Adım adım rehber",
    shots: "Sohbeti dışa aktaramıyor musunuz? Ekran görüntülerini PDF’e dönüştürün",
  };

export const importHelp: Record<Locale, ImportHelp> = {
  es: importHelpEs,
  pt: importHelpPt,
  it: importHelpIt,
  fr: importHelpFr,
  de: importHelpDe,
  en: importHelpEn,
  ja: importHelpJa,
  ko: importHelpKo,
  th: importHelpTh,
  'zh-tw': importHelpZhTw,
  ar: importHelpAr,
  id: importHelpId,
  tr: importHelpTr,
};
