/**
 * The words around the payment: the price with its taxes, what the payment window asks and why, and the
 * preview of the paid version made from the visitor's own chat. Every line must stay true:
 *  - taxes: siteConfig.tax says whether Polar adds them on top or includes them in the price;
 *  - the payment window is Polar's. It is in English until Polar turns its translation on (siteConfig.checkoutTranslated);
 *  - Polar sends the order confirmation, with the receipt, to the email typed there;
 *  - Google Pay is not promised: Polar's window did not offer it when checked in December 2026.
 */
export interface CheckoutStrings {
  taxNote: string;
  taxIncluded: string;
  /** `{t}`: the total seen in Polar's window for a buyer in France (siteConfig.tax.exampleTotal). */
  taxExample: string;
  title: string;
  window: string;
  /** Empty in English. */
  english: string;
  email: string;
  address: string;
  after: string;
  go: string;
  back: string;
  /** Short form of the refund policy, for the bar pinned to the bottom of phones. */
  guarantee: string;
  card: string;
  /** Devices that have Apple Pay. */
  apple: string;
  paidTitle: string;
  photo: string;
  open: string;
  faq: string;
}

export const checkoutEs: CheckoutStrings = {
  taxNote: "Según tu país, se añaden impuestos a este precio.",
  taxIncluded: "Impuestos incluidos: es el precio final.",
  taxExample: "Ejemplo: {t} en total en Francia.",
  title: "Antes de pagar",
  window: "Se abre una ventana de pago segura de Polar, nuestro revendedor oficial. Ahí ves el total exacto antes de pagar.",
  english: "La ventana está en inglés: «Email» (correo), «Billing address» (dirección de facturación), «Pay now» (pagar).",
  email: "El correo sirve para enviarte la confirmación con el recibo y para encontrar tu compra si nos escribes.",
  address: "El precio es final, impuestos incluidos. La dirección de facturación solo indica a qué país corresponde el impuesto: no cambia el precio.",
  after: "Tu PDF se descarga aquí justo después del pago. El archivo queda desbloqueado en este navegador.",
  go: "Continuar al pago",
  back: "Cancelar",
  guarantee: "Reembolso en 14 días",
  card: "Tarjeta bancaria",
  apple: "Tarjeta bancaria o Apple Pay",
  paidTitle: "Vista previa de la versión de pago, con tu chat",
  photo: "Tus fotos en su sitio",
  open: "Abrir la vista previa en PDF",
  faq: "¿Qué pasa al pagar y por qué se pide un correo?",
};

export const checkoutPt: CheckoutStrings = {
  taxNote: "Dependendo do seu país, são acrescentados impostos a este preço.",
  taxIncluded: "Impostos incluídos: este é o preço final.",
  taxExample: "Exemplo: {t} no total na França.",
  title: "Antes de pagar",
  window: "Abre-se uma janela de pagamento segura da Polar, nossa revendedora oficial. Nela você vê o total exato antes de pagar.",
  english: "A janela está em inglês: “Email” (e-mail), “Billing address” (endereço de cobrança), “Pay now” (pagar).",
  email: "O e-mail serve para enviar a confirmação com o recibo e para encontrar sua compra se você nos escrever.",
  address: "O preço é final, com impostos. O endereço de cobrança só indica a que país vai o imposto: ele não muda o preço.",
  after: "Seu PDF é baixado aqui logo após o pagamento. O arquivo fica desbloqueado neste navegador.",
  go: "Continuar para o pagamento",
  back: "Cancelar",
  guarantee: "Reembolso em até 14 dias",
  card: "Cartão",
  apple: "Cartão ou Apple Pay",
  paidTitle: "Prévia da versão paga, com a sua conversa",
  photo: "Suas fotos no lugar certo",
  open: "Abrir a prévia em PDF",
  faq: "O que acontece no pagamento e por que pedem um e-mail?",
};

export const checkoutIt: CheckoutStrings = {
  taxNote: "A seconda del tuo Paese, a questo prezzo si aggiungono le tasse.",
  taxIncluded: "Tasse incluse: è il prezzo finale.",
  taxExample: "Esempio: {t} in totale in Francia.",
  title: "Prima di pagare",
  window: "Si apre una finestra di pagamento sicura di Polar, il nostro rivenditore ufficiale. Lì vedi il totale esatto prima di pagare.",
  english: "La finestra è in inglese: «Email» (email), «Billing address» (indirizzo di fatturazione), «Pay now» (paga).",
  email: "L’email serve a inviarti la conferma con la ricevuta e a ritrovare il tuo acquisto se ci scrivi.",
  address: "Il prezzo è finale, tasse incluse. L’indirizzo di fatturazione indica solo a quale Paese vanno le tasse: non cambia il prezzo.",
  after: "Il PDF si scarica qui subito dopo il pagamento. Il file resta sbloccato in questo browser.",
  go: "Continua al pagamento",
  back: "Annulla",
  guarantee: "Rimborso entro 14 giorni",
  card: "Carta",
  apple: "Carta o Apple Pay",
  paidTitle: "Anteprima della versione a pagamento, con la tua chat",
  photo: "Le tue foto al loro posto",
  open: "Apri l’anteprima in PDF",
  faq: "Cosa succede al pagamento e perché viene chiesta un’email?",
};

export const checkoutFr: CheckoutStrings = {
  taxNote: "Selon votre pays, des taxes s’ajoutent à ce prix.",
  taxIncluded: "Taxes comprises : c’est le prix final.",
  taxExample: "Exemple : {t} au total en France.",
  title: "Avant de payer",
  window: "Une fenêtre de paiement sécurisée s’ouvre, celle de Polar, notre revendeur officiel. Vous y voyez le total exact avant de payer.",
  english: "La fenêtre est en anglais : « Email » (e-mail), « Billing address » (adresse de facturation), « Pay now » (payer).",
  email: "L’e-mail sert à vous envoyer la confirmation avec le reçu, et à retrouver votre achat si vous nous écrivez.",
  address: "Le prix est final, taxes comprises. L’adresse de facturation sert seulement à répartir la taxe selon votre pays : elle ne change pas le prix.",
  after: "Votre PDF se télécharge ici juste après le paiement. Le fichier reste débloqué dans ce navigateur.",
  go: "Continuer vers le paiement",
  back: "Annuler",
  guarantee: "Remboursé sous 14 jours",
  card: "Carte bancaire",
  apple: "Carte bancaire ou Apple Pay",
  paidTitle: "Aperçu de la version payante, avec votre conversation",
  photo: "Vos photos à leur place",
  open: "Ouvrir l’aperçu en PDF",
  faq: "Que se passe-t-il au paiement, et pourquoi demande-t-on un e-mail ?",
};

export const checkoutDe: CheckoutStrings = {
  taxNote: "Je nach Land kommen Steuern zu diesem Preis hinzu.",
  taxIncluded: "Inklusive Steuern: Das ist der Endpreis.",
  taxExample: "Beispiel: {t} insgesamt in Frankreich.",
  title: "Vor dem Bezahlen",
  window: "Es öffnet sich ein sicheres Zahlungsfenster von Polar, unserem offiziellen Wiederverkäufer. Dort siehst du den genauen Gesamtbetrag, bevor du bezahlst.",
  english: "Das Fenster ist auf Englisch: „Email“ (E-Mail), „Billing address“ (Rechnungsadresse), „Pay now“ (bezahlen).",
  email: "An die E-Mail-Adresse gehen die Bestätigung und der Beleg. Außerdem finden wir damit deinen Kauf, wenn du uns schreibst.",
  address: "Der Preis ist endgültig, inklusive Steuern. Die Rechnungsadresse bestimmt nur, in welches Land die Steuer geht: Der Preis ändert sich nicht.",
  after: "Dein PDF wird direkt nach der Zahlung hier heruntergeladen. Die Datei bleibt in diesem Browser freigeschaltet.",
  go: "Weiter zur Zahlung",
  back: "Abbrechen",
  guarantee: "14 Tage Geld-zurück",
  card: "Karte",
  apple: "Karte oder Apple Pay",
  paidTitle: "Vorschau der bezahlten Version mit deinem Chat",
  photo: "Deine Fotos an ihrem Platz",
  open: "Vorschau als PDF öffnen",
  faq: "Was passiert beim Bezahlen, und warum wird eine E-Mail-Adresse verlangt?",
};

export const checkoutEn: CheckoutStrings = {
  taxNote: "Depending on your country, taxes are added to this price.",
  taxIncluded: "Taxes included: this is the final price.",
  taxExample: "Example: {t} in total in France.",
  title: "Before you pay",
  window: "A secure payment window opens. It belongs to Polar, our official reseller, and shows the exact total before you pay.",
  english: "",
  email: "Your email is used to send you the confirmation with your receipt, and to find your purchase if you write to us.",
  address: "The price is final, taxes included. The billing address only tells which country the tax goes to: it does not change the price.",
  after: "Your PDF downloads here right after the payment. The file stays unlocked in this browser.",
  go: "Continue to payment",
  back: "Cancel",
  guarantee: "14-day refund",
  card: "Card",
  apple: "Card or Apple Pay",
  paidTitle: "Preview of the paid version, with your chat",
  photo: "Your photos in place",
  open: "Open the PDF preview",
  faq: "What happens when I pay, and why is an email needed?",
};

export const checkoutJa: CheckoutStrings = {
  taxNote: "お住まいの国によっては、この価格に税金が加算されます。",
  taxIncluded: "税込み：これが最終価格です。",
  taxExample: "例：フランスでは合計{t}。",
  title: "お支払いの前に",
  window: "公式販売代理店Polarの安全な決済画面が開きます。お支払い前に正確な合計額を確認できます。",
  english: "画面は英語です：「Email」（メールアドレス）、「Billing address」（請求先住所）、「Pay now」（支払う）。",
  email: "メールアドレスは、領収書つきの確認メールの送付と、お問い合わせの際にご購入を確認するために使います。",
  address: "表示価格は税込の最終価格です。請求先住所は税の納付先の国を判定するためだけに使い、価格は変わりません。",
  after: "お支払い後すぐに、このページでPDFがダウンロードされます。ファイルはこのブラウザでロック解除されたままになります。",
  go: "お支払いに進む",
  back: "キャンセル",
  guarantee: "14日以内返金",
  card: "カード",
  apple: "カード、Apple Pay",
  paidTitle: "有料版のプレビュー（あなたのトーク）",
  photo: "写真を元の位置に表示",
  open: "PDFでプレビューを開く",
  faq: "お支払い時の流れは？メールアドレスが必要なのはなぜですか？",
};

export const checkoutKo: CheckoutStrings = {
  taxNote: "국가에 따라 이 가격에 세금이 추가됩니다.",
  taxIncluded: "세금 포함: 최종 가격입니다.",
  taxExample: "예: 프랑스에서는 총 {t}.",
  title: "결제하기 전에",
  window: "공식 리셀러인 Polar의 안전한 결제 창이 열립니다. 결제 전에 정확한 총액을 확인할 수 있습니다.",
  english: "결제 창은 영어로 표시됩니다: ‘Email’(이메일), ‘Billing address’(청구지 주소), ‘Pay now’(결제하기).",
  email: "이메일은 영수증이 포함된 확인 메일을 보내고, 문의하실 때 구매 내역을 찾는 데 사용됩니다.",
  address: "표시 가격은 세금이 포함된 최종 가격입니다. 청구지 주소는 세금을 납부할 국가를 정하는 데만 쓰이며 가격은 바뀌지 않습니다.",
  after: "결제 직후 이 페이지에서 PDF가 다운로드됩니다. 파일은 이 브라우저에서 계속 잠금 해제된 상태로 유지됩니다.",
  go: "결제로 계속",
  back: "취소",
  guarantee: "14일 이내 환불",
  card: "카드",
  apple: "카드 또는 Apple Pay",
  paidTitle: "내 대화로 보는 유료 버전 미리보기",
  photo: "사진이 제자리에",
  open: "PDF 미리보기 열기",
  faq: "결제하면 어떻게 진행되나요? 이메일은 왜 필요한가요?",
};

export const checkoutTh: CheckoutStrings = {
  taxNote: "อาจมีภาษีเพิ่มจากราคานี้ ขึ้นอยู่กับประเทศของคุณ",
  taxIncluded: "รวมภาษีแล้ว นี่คือราคาสุดท้าย",
  taxExample: "ตัวอย่าง: รวม {t} ในฝรั่งเศส",
  title: "ก่อนชำระเงิน",
  window: "หน้าต่างชำระเงินที่ปลอดภัยของ Polar ตัวแทนจำหน่ายอย่างเป็นทางการของเราจะเปิดขึ้น คุณจะเห็นยอดรวมที่แน่นอนก่อนชำระ",
  english: "หน้าต่างเป็นภาษาอังกฤษ: “Email” (อีเมล) “Billing address” (ที่อยู่สำหรับออกใบเสร็จ) “Pay now” (ชำระเงิน)",
  email: "อีเมลใช้สำหรับส่งการยืนยันพร้อมใบเสร็จ และใช้ค้นหาการซื้อของคุณเมื่อคุณติดต่อเรา",
  address: "ราคานี้รวมภาษีแล้วและเป็นราคาสุดท้าย ที่อยู่สำหรับออกใบเสร็จใช้เพียงระบุประเทศที่ต้องนำส่งภาษี ราคาไม่เปลี่ยน",
  after: "PDF จะดาวน์โหลดที่หน้านี้ทันทีหลังชำระเงิน และไฟล์จะปลดล็อกอยู่ในเบราว์เซอร์นี้",
  go: "ไปที่การชำระเงิน",
  back: "ยกเลิก",
  guarantee: "คืนเงินภายใน 14 วัน",
  card: "บัตร",
  apple: "บัตรหรือ Apple Pay",
  paidTitle: "ตัวอย่างฉบับเสียเงินจากแชทของคุณ",
  photo: "รูปภาพของคุณอยู่ในตำแหน่งเดิม",
  open: "เปิดตัวอย่าง PDF",
  faq: "เมื่อชำระเงินจะเกิดอะไรขึ้น และทำไมต้องใช้อีเมล",
};

export const checkoutZhTw: CheckoutStrings = {
  taxNote: "依您所在的國家，此價格可能另加稅金。",
  taxIncluded: "已含稅：這就是最終價格。",
  taxExample: "例如：在法國總計 {t}。",
  title: "付款之前",
  window: "接著會開啟官方經銷商 Polar 的安全付款視窗，付款前即可看到確切總額。",
  english: "視窗為英文：「Email」（電子郵件）、「Billing address」（帳單地址）、「Pay now」（付款）。",
  email: "電子郵件用來寄送附收據的確認信，並在您來信時查詢您的購買記錄。",
  address: "價格已含稅，即最終金額。帳單地址僅用來判定稅款歸屬的國家，不會改變價格。",
  after: "付款後，PDF 會立即在此頁面下載。該檔案會在這個瀏覽器中保持解鎖。",
  go: "前往付款",
  back: "取消",
  guarantee: "14 天內可退款",
  card: "信用卡",
  apple: "信用卡或 Apple Pay",
  paidTitle: "以您的聊天記錄預覽付費版",
  photo: "照片顯示在原本的位置",
  open: "開啟 PDF 預覽",
  faq: "付款時會發生什麼事？為什麼需要電子郵件？",
};

export const checkoutAr: CheckoutStrings = {
  taxNote: "قد تُضاف ضرائب إلى هذا السعر حسب بلدك.",
  taxIncluded: "شامل الضرائب: هذا هو السعر النهائي.",
  taxExample: "مثال: {t} إجمالًا في فرنسا.",
  title: "قبل الدفع",
  window: "تُفتح نافذة دفع آمنة تابعة لـ Polar، البائع الرسمي لدينا، وتعرض المبلغ الإجمالي الدقيق قبل أن تدفع.",
  english: "النافذة بالإنجليزية: «Email» (البريد الإلكتروني)، «Billing address» (عنوان الفوترة)، «Pay now» (ادفع).",
  email: "يُستخدم البريد الإلكتروني لإرسال التأكيد مع الإيصال، وللعثور على عملية الشراء إذا راسلتنا.",
  address: "السعر نهائي ويشمل الضرائب. يُستخدم عنوان الفوترة فقط لتحديد البلد الذي تذهب إليه الضريبة، ولا يغيّر السعر.",
  after: "يُنزَّل ملف PDF هنا مباشرة بعد الدفع. ويبقى الملف مفتوحًا في هذا المتصفح.",
  go: "المتابعة إلى الدفع",
  back: "إلغاء",
  guarantee: "استرداد خلال 14 يومًا",
  card: "بطاقة",
  apple: "بطاقة أو Apple Pay",
  paidTitle: "معاينة النسخة المدفوعة بمحادثتك",
  photo: "صورك في مكانها",
  open: "افتح معاينة PDF",
  faq: "ماذا يحدث عند الدفع، ولماذا يُطلب البريد الإلكتروني؟",
};

export const checkoutId: CheckoutStrings = {
  taxNote: "Tergantung negara Anda, pajak ditambahkan ke harga ini.",
  taxIncluded: "Sudah termasuk pajak: ini harga akhirnya.",
  taxExample: "Contoh: total {t} di Prancis.",
  title: "Sebelum membayar",
  window: "Jendela pembayaran aman dari Polar, penjual resmi kami, akan terbuka. Anda melihat total pastinya sebelum membayar.",
  english: "Jendelanya berbahasa Inggris: “Email” (email), “Billing address” (alamat penagihan), “Pay now” (bayar).",
  email: "Email dipakai untuk mengirim konfirmasi beserta tanda terima, dan untuk menemukan pembelian Anda jika Anda menghubungi kami.",
  address: "Harga sudah final, termasuk pajak. Alamat penagihan hanya menentukan negara tujuan pajak: harganya tidak berubah.",
  after: "PDF Anda diunduh di sini tepat setelah pembayaran. File tetap terbuka di browser ini.",
  go: "Lanjut ke pembayaran",
  back: "Batal",
  guarantee: "Refund dalam 14 hari",
  card: "Kartu",
  apple: "Kartu atau Apple Pay",
  paidTitle: "Pratinjau versi berbayar dengan chat Anda",
  photo: "Foto Anda di tempatnya",
  open: "Buka pratinjau PDF",
  faq: "Apa yang terjadi saat membayar, dan mengapa email diperlukan?",
};

export const checkoutTr: CheckoutStrings = {
  taxNote: "Ülkenize göre bu fiyata vergi eklenir.",
  taxIncluded: "Vergiler dahil: bu son fiyattır.",
  taxExample: "Örnek: Fransa’da toplam {t}.",
  title: "Ödemeden önce",
  window: "Resmi satıcımız Polar’ın güvenli ödeme penceresi açılır. Ödemeden önce kesin toplamı orada görürsünüz.",
  english: "Pencere İngilizcedir: “Email” (e-posta), “Billing address” (fatura adresi), “Pay now” (öde).",
  email: "E-posta, makbuzla birlikte onayı göndermek ve bize yazarsanız satın alımınızı bulmak için kullanılır.",
  address: "Fiyat nihaidir, vergiler dahildir. Fatura adresi yalnızca verginin hangi ülkeye gideceğini belirler: fiyatı değiştirmez.",
  after: "PDF’iniz ödemeden hemen sonra burada indirilir. Dosya bu tarayıcıda açık kalır.",
  go: "Ödemeye devam et",
  back: "Vazgeç",
  guarantee: "14 gün içinde iade",
  card: "Kart",
  apple: "Kart veya Apple Pay",
  paidTitle: "Sohbetinizle ücretli sürümün önizlemesi",
  photo: "Fotoğraflarınız yerli yerinde",
  open: "PDF önizlemesini aç",
  faq: "Ödeme sırasında ne olur ve neden e-posta istenir?",
};
