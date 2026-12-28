/**
 * The offer shown next to the free text PDF: plain facts about what the payment
 * adds, nothing more. The same offer under the analyzer's free statistics.
 *
 * Every line must stay true: paid PDFs carry the file's SHA-256 and not the
 * site's name in the footer (lib/pdf/ChatDocument.tsx), and the file never
 * leaves the browser.
 */

export interface PaywallStrings {
  /** The converter: the text PDF is free, this is about the photos and the evidence edition. */
  chat: {
    evidence: string;
    clean: string;
    cta: string;
    reassure: [string, string, string];
  };
  /** Once paid: the button that (re)starts the download. Safari can block a download that no tap started. */
  downloadFull: string;
  /** Under the messages shown in the page, over the blurred rest. `count` is already formatted. */
  rest: (count: string) => string;
  /** The file's real figures, already formatted. */
  metrics: (messages: string, pages: string, range: string) => string;
  /** Opens a made-up chat in the evidence edition: what the paid PDF looks like. */
  proofSample: string;
  /** Short label of a download button whose card already says the price. */
  download: string;
  /** Under the sample link once the PDF is built, with the links to get it. */
  proofReady: string;
  proofOpen: string;
  proofError: string;
}

export const paywallEn: PaywallStrings = {
  chat: {
    evidence: 'Evidence edition included: cover page with participants and dates, plus the SHA-256 fingerprint of your original file',
    clean: 'Clean pages: no ConversaPDF name in the footer',
    cta: 'Unlock & Download PDF',
    reassure: ['One-time payment (no subscription)', 'Processed locally in your browser (never uploaded)', 'Instant download'],
  },
  downloadFull: 'Download my full PDF',
  rest: (n) => `${n} more messages in the full PDF`,
  metrics: (m, p, r) => `${m} messages · ≈ ${p} pages · ${r}`,
  proofSample: 'See a sample Evidence PDF',
  download: 'Download',
  proofReady: 'Your sample PDF is ready. Nothing showing? Open this page in Safari or Chrome.',
  proofOpen: 'Open in a new tab',
  proofError: 'The sample PDF could not be created. Try again, or open this page in Safari or Chrome.',
};

export const paywallFr: PaywallStrings = {
  chat: {
    evidence: 'Version Preuve comprise : page de garde avec participants et période, et empreinte SHA-256 de votre fichier original',
    clean: 'Pages neutres : pas de mention ConversaPDF en pied de page',
    cta: 'Débloquer et télécharger le PDF',
    reassure: ['Paiement unique (sans abonnement)', 'Traitement 100 % local dans votre navigateur (aucun envoi sur serveur)', 'Téléchargement immédiat'],
  },
  downloadFull: 'Télécharger mon PDF complet',
  rest: (n) => `${n} autres messages dans le PDF complet`,
  metrics: (m, p, r) => `${m} messages · ≈ ${p} pages · ${r}`,
  proofSample: 'Voir un exemple de PDF Preuve',
  download: 'Télécharger',
  proofReady: 'Votre exemple de PDF est prêt. Rien ne s’affiche ? Ouvrez cette page dans Safari ou Chrome.',
  proofOpen: 'Ouvrir dans un onglet',
  proofError: 'L’exemple n’a pas pu être créé. Réessayez, ou ouvrez cette page dans Safari ou Chrome.',
};

export const paywallEs: PaywallStrings = {
  chat: {
    evidence: 'Versión Prueba incluida: portada con participantes y periodo, y huella SHA-256 de tu archivo original',
    clean: 'Páginas limpias: sin el nombre de ConversaPDF en el pie de página',
    cta: 'Desbloquear y descargar el PDF',
    reassure: ['Pago único (sin suscripción)', 'Procesado en tu navegador (nunca se sube)', 'Descarga inmediata'],
  },
  downloadFull: 'Descargar mi PDF completo',
  rest: (n) => `${n} mensajes más en el PDF completo`,
  metrics: (m, p, r) => `${m} mensajes · ≈ ${p} páginas · ${r}`,
  proofSample: 'Ver un ejemplo de PDF Prueba',
  download: 'Descargar',
  proofReady: 'Tu PDF de ejemplo está listo. ¿No aparece nada? Abre esta página en Safari o Chrome.',
  proofOpen: 'Abrir en una pestaña',
  proofError: 'No se pudo crear el ejemplo. Inténtalo de nuevo o abre esta página en Safari o Chrome.',
};

export const paywallPt: PaywallStrings = {
  chat: {
    evidence: 'Versão Prova incluída: capa com participantes e período, e impressão digital SHA-256 do seu arquivo original',
    clean: 'Páginas limpas: sem o nome do ConversaPDF no rodapé',
    cta: 'Desbloquear e baixar o PDF',
    reassure: ['Pagamento único (sem assinatura)', 'Processado no seu navegador (nunca enviado)', 'Download imediato'],
  },
  downloadFull: 'Baixar meu PDF completo',
  rest: (n) => `Mais ${n} mensagens no PDF completo`,
  metrics: (m, p, r) => `${m} mensagens · ≈ ${p} páginas · ${r}`,
  proofSample: 'Ver um exemplo de PDF Prova',
  download: 'Baixar',
  proofReady: 'Seu PDF de exemplo está pronto. Nada apareceu? Abra esta página no Safari ou no Chrome.',
  proofOpen: 'Abrir em uma nova aba',
  proofError: 'Não foi possível criar o exemplo. Tente de novo ou abra esta página no Safari ou no Chrome.',
};

export const paywallIt: PaywallStrings = {
  chat: {
    evidence: 'Versione Prova inclusa: copertina con partecipanti e periodo, e impronta SHA-256 del tuo file originale',
    clean: 'Pagine pulite: senza il nome ConversaPDF a piè di pagina',
    cta: 'Sblocca e scarica il PDF',
    reassure: ['Pagamento unico (nessun abbonamento)', 'Elaborato nel tuo browser (mai caricato)', 'Download immediato'],
  },
  downloadFull: 'Scarica il mio PDF completo',
  rest: (n) => `Altri ${n} messaggi nel PDF completo`,
  metrics: (m, p, r) => `${m} messaggi · ≈ ${p} pagine · ${r}`,
  proofSample: 'Vedi un esempio di PDF Prova',
  download: 'Scarica',
  proofReady: 'Il PDF di esempio è pronto. Non si vede nulla? Apri questa pagina in Safari o Chrome.',
  proofOpen: 'Apri in una nuova scheda',
  proofError: 'Impossibile creare l’esempio. Riprova o apri questa pagina in Safari o Chrome.',
};

export const paywallDe: PaywallStrings = {
  chat: {
    evidence: 'Beweis-Version inklusive: Deckblatt mit Teilnehmern und Zeitraum sowie SHA-256-Fingerabdruck deiner Originaldatei',
    clean: 'Neutrale Seiten: kein ConversaPDF-Name in der Fußzeile',
    cta: 'Freischalten und PDF herunterladen',
    reassure: ['Einmalzahlung (kein Abo)', 'Verarbeitung lokal im Browser (kein Upload)', 'Sofortiger Download'],
  },
  downloadFull: 'Mein vollständiges PDF herunterladen',
  rest: (n) => `${n} weitere Nachrichten im vollständigen PDF`,
  metrics: (m, p, r) => `${m} Nachrichten · ≈ ${p} Seiten · ${r}`,
  proofSample: 'Beispiel für ein Beweis-PDF ansehen',
  download: 'Herunterladen',
  proofReady: 'Dein Beispiel-PDF ist fertig. Nichts zu sehen? Öffne diese Seite in Safari oder Chrome.',
  proofOpen: 'In neuem Tab öffnen',
  proofError: 'Das Beispiel konnte nicht erstellt werden. Versuche es erneut oder öffne diese Seite in Safari oder Chrome.',
};

export const paywallJa: PaywallStrings = {
  chat: {
    evidence: '「証拠用」も込み：参加者と期間を記した表紙と、元ファイルのSHA-256ハッシュ値つき',
    clean: 'すっきりしたページ：フッターにConversaPDFの名前が入りません',
    cta: 'ロックを解除してPDFをダウンロード',
    reassure: ['1回払い（サブスクなし）', 'ブラウザ内で処理（アップロードなし）', 'すぐにダウンロード'],
  },
  downloadFull: '完全版PDFをダウンロード',
  rest: (n) => `完全版PDFにはさらに${n}件のメッセージ`,
  metrics: (m, p, r) => `${m}件のメッセージ · 約${p}ページ · ${r}`,
  proofSample: '「証拠用」PDFの見本を見る',
  download: 'ダウンロード',
  proofReady: '見本のPDFができました。表示されない場合は、SafariかChromeでこのページを開いてください。',
  proofOpen: '新しいタブで開く',
  proofError: '見本を作成できませんでした。もう一度試すか、SafariかChromeでこのページを開いてください。',
};

export const paywallKo: PaywallStrings = {
  chat: {
    evidence: '‘증거용’ 버전 포함: 참여자와 기간이 적힌 표지, 원본 파일의 SHA-256 해시값',
    clean: '깔끔한 페이지: 바닥글에 ConversaPDF 이름이 표시되지 않음',
    cta: '잠금 해제하고 PDF 다운로드',
    reassure: ['1회 결제 (구독 아님)', '브라우저에서 처리 (업로드 없음)', '즉시 다운로드'],
  },
  downloadFull: '전체 PDF 다운로드',
  rest: (n) => `전체 PDF에 메시지 ${n}개 더`,
  metrics: (m, p, r) => `메시지 ${m}개 · 약 ${p}페이지 · ${r}`,
  proofSample: '‘증거용’ PDF 예시 보기',
  download: '다운로드',
  proofReady: '예시 PDF가 준비되었습니다. 아무것도 보이지 않으면 Safari나 Chrome에서 이 페이지를 여세요.',
  proofOpen: '새 탭에서 열기',
  proofError: '예시를 만들지 못했습니다. 다시 시도하거나 Safari나 Chrome에서 이 페이지를 여세요.',
};

export const paywallTh: PaywallStrings = {
  chat: {
    evidence: 'รวมฉบับ “หลักฐาน”: หน้าปกแสดงผู้เข้าร่วมและช่วงเวลา พร้อมค่าแฮช SHA-256 ของไฟล์ต้นฉบับ',
    clean: 'หน้าเอกสารสะอาดตา: ไม่มีชื่อ ConversaPDF ที่ท้ายกระดาษ',
    cta: 'ปลดล็อกและดาวน์โหลด PDF',
    reassure: ['จ่ายครั้งเดียว (ไม่ใช่สมาชิกรายเดือน)', 'ประมวลผลในเบราว์เซอร์ (ไม่อัปโหลด)', 'ดาวน์โหลดได้ทันที'],
  },
  downloadFull: 'ดาวน์โหลด PDF ฉบับเต็ม',
  rest: (n) => `อีก ${n} ข้อความใน PDF ฉบับเต็ม`,
  metrics: (m, p, r) => `${m} ข้อความ · ประมาณ ${p} หน้า · ${r}`,
  proofSample: 'ดูตัวอย่าง PDF ฉบับ “หลักฐาน”',
  download: 'ดาวน์โหลด',
  proofReady: 'PDF ตัวอย่างพร้อมแล้ว หากไม่มีอะไรแสดง ให้เปิดหน้านี้ใน Safari หรือ Chrome',
  proofOpen: 'เปิดในแท็บใหม่',
  proofError: 'สร้างตัวอย่างไม่สำเร็จ ลองอีกครั้ง หรือเปิดหน้านี้ใน Safari หรือ Chrome',
};

export const paywallZhTw: PaywallStrings = {
  chat: {
    evidence: '含「證據版」：列出參與者與期間的封面，以及原始檔案的 SHA-256 雜湊值',
    clean: '頁面乾淨：頁尾不會出現 ConversaPDF 名稱',
    cta: '解鎖並下載 PDF',
    reassure: ['一次性付費，非訂閱制', '僅在瀏覽器本機處理，不上傳伺服器', '立即下載'],
  },
  downloadFull: '下載完整 PDF',
  rest: (n) => `完整 PDF 還有 ${n} 則訊息`,
  metrics: (m, p, r) => `${m} 則訊息 · 約 ${p} 頁 · ${r}`,
  proofSample: '查看「證據版」PDF 範例',
  download: '下載',
  proofReady: '範例 PDF 已準備好。沒有任何畫面？請用 Safari 或 Chrome 開啟本頁。',
  proofOpen: '在新分頁開啟',
  proofError: '無法建立範例。請再試一次，或用 Safari 或 Chrome 開啟本頁。',
};

export const paywallAr: PaywallStrings = {
  chat: {
    evidence: 'تشمل نسخة «دليل»: غلاف بالمشاركين والفترة، وبصمة SHA-256 لملفك الأصلي',
    clean: 'صفحات نظيفة: دون اسم ConversaPDF في التذييل',
    cta: 'افتح ونزّل ملف PDF',
    reassure: ['دفعة واحدة (بلا اشتراك)', 'المعالجة داخل متصفحك (لا رفع لأي ملف)', 'تنزيل فوري'],
  },
  downloadFull: 'نزّل ملف PDF الكامل',
  rest: (n) => `${n} رسالة أخرى في ملف PDF الكامل`,
  metrics: (m, p, r) => `${m} رسالة · نحو ${p} صفحة · ${r}`,
  proofSample: 'شاهد نموذجًا من نسخة «دليل»',
  download: 'تنزيل',
  proofReady: 'ملف PDF التجريبي جاهز. لا يظهر شيء؟ افتح هذه الصفحة في Safari أو Chrome.',
  proofOpen: 'فتح في علامة تبويب جديدة',
  proofError: 'تعذّر إنشاء المثال. حاول مرة أخرى أو افتح هذه الصفحة في Safari أو Chrome.',
};

export const paywallId: PaywallStrings = {
  chat: {
    evidence: 'Termasuk edisi “Bukti”: sampul berisi peserta dan periode, serta sidik jari SHA-256 file asli Anda',
    clean: 'Halaman bersih: tanpa nama ConversaPDF di footer',
    cta: 'Buka dan unduh PDF',
    reassure: ['Bayar sekali (tanpa langganan)', 'Diproses di browser Anda (tidak diunggah)', 'Unduh langsung'],
  },
  downloadFull: 'Unduh PDF lengkap saya',
  rest: (n) => `${n} pesan lagi di PDF lengkap`,
  metrics: (m, p, r) => `${m} pesan · ± ${p} halaman · ${r}`,
  proofSample: 'Lihat contoh PDF edisi “Bukti”',
  download: 'Unduh',
  proofReady: 'Contoh PDF sudah siap. Tidak muncul apa-apa? Buka halaman ini di Safari atau Chrome.',
  proofOpen: 'Buka di tab baru',
  proofError: 'Contoh gagal dibuat. Coba lagi, atau buka halaman ini di Safari atau Chrome.',
};

export const paywallTr: PaywallStrings = {
  chat: {
    evidence: '“Delil” sürümü dahil: katılımcıları ve dönemi gösteren kapak ile orijinal dosyanın SHA-256 parmak izi',
    clean: 'Temiz sayfalar: alt bilgide ConversaPDF adı yer almaz',
    cta: 'Kilidi aç ve PDF’i indir',
    reassure: ['Tek seferlik ödeme (abonelik yok)', 'Tarayıcında işlenir (yüklenmez)', 'Anında indirme'],
  },
  downloadFull: 'Tam PDF’imi indir',
  rest: (n) => `Tam PDF’te ${n} mesaj daha`,
  metrics: (m, p, r) => `${m} mesaj · ≈ ${p} sayfa · ${r}`,
  proofSample: 'Örnek “Delil” PDF’ini gör',
  download: 'İndir',
  proofReady: 'Örnek PDF hazır. Bir şey görünmüyor mu? Bu sayfayı Safari veya Chrome’da açın.',
  proofOpen: 'Yeni sekmede aç',
  proofError: 'Örnek oluşturulamadı. Tekrar deneyin veya bu sayfayı Safari ya da Chrome’da açın.',
};
