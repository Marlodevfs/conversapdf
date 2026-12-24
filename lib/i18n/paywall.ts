/**
 * The offer shown once a chat is past the free tier: plain facts about what
 * the payment unlocks, nothing more. Two versions: the converter (the PDF)
 * and the analyzer (the full statistics and the PDF, one payment for both).
 *
 * Every line must stay true: the PDF footer carries the file's SHA-256
 * (lib/pdf/ChatDocument.tsx), paid PDFs have no watermark and no message
 * cap, and the file never leaves the browser.
 */

export interface OfferStrings {
  /** `app` is the chat app's name (WhatsApp, LINE...). */
  title: (app: string) => string;
  /** `pages` is already formatted. */
  subtitle: (pages: string) => string;
  /** `count`: number of messages, already formatted. */
  points: (count: string) => [string, string, string];
  cta: string;
  /** Joined with " • " under the button. */
  reassure: [string, string, string];
}

export interface PaywallStrings {
  chat: OfferStrings;
  analyzer: OfferStrings;
  /** Once paid: the button that (re)starts the download. Safari can block a download that no tap started. */
  downloadFull: string;
  /** Under the messages shown in the page, over the blurred rest. `count` is already formatted. */
  rest: (count: string) => string;
  /** The file's real figures, already formatted. */
  metrics: (messages: string, pages: string, range: string) => string;
  /** On the analyzer's locked sections. */
  statsLocked: string;
  /** Opens a made-up chat in the evidence edition: what the paid PDF looks like. */
  proofSample: string;
}

const APPS: Record<string, string> = { whatsapp: 'WhatsApp', instagram: 'Instagram', messenger: 'Messenger', meta: 'Messenger', line: 'LINE', kakao: 'KakaoTalk' };
export const chatAppName = (app: string | undefined) => APPS[app || 'whatsapp'] || 'WhatsApp';

export const paywallEn: PaywallStrings = {
  chat: {
    title: (app) => `Unlock your complete ${app} PDF`,
    subtitle: (p) => `Your file is parsed and formatted. Unlock all ${p} pages for instant download—no watermarks, no message cap.`,
    points: (n) => [
      `Complete export: All ${n} messages in chronological order with exact dates and timestamps`,
      'Print-ready layout: Clean bubble formatting, media placeholders, and automatic page breaks',
      'Evidence edition included: cover page with participants and dates, plus the SHA-256 fingerprint of your original file',
    ],
    cta: 'Unlock & Download PDF',
    reassure: ['One-time payment (no subscription)', 'Processed locally in your browser (never uploaded)', 'Instant download'],
  },
  analyzer: {
    title: (app) => `Unlock the full ${app} chat analysis and PDF report`,
    subtitle: () => 'Your file was parsed on your device. See every statistic now and download the full PDF, with no message cap.',
    points: (n) => [
      'Full statistics: message share per person, average reply time, activity by hour and day, most used words',
      `Unlimited PDF export: all ${n} messages in one file, clean layout, no watermark`,
      'Safe on your phone: Apple Pay accepted, and your file stays on this device during checkout',
    ],
    cta: 'Unlock the full version',
    reassure: ['One-time payment, no subscription', 'Your chat is processed in your browser, never uploaded', 'Unlocked right after payment'],
  },
  downloadFull: 'Download my full PDF',
  rest: (n) => `${n} more messages in the full PDF`,
  metrics: (m, p, r) => `${m} messages · ≈ ${p} pages · ${r}`,
  statsLocked: 'Included in the full analysis',
  proofSample: 'See a sample Evidence PDF',
};

export const paywallFr: PaywallStrings = {
  chat: {
    title: (app) => `Débloquez votre PDF ${app} complet`,
    subtitle: (p) => `Votre fichier est prêt. Débloquez les ${p} pages en téléchargement immédiat, sans filigrane ni limite de messages.`,
    points: (n) => [
      `Export intégral : les ${n} messages avec dates et heures exactes`,
      'Mise en page prête à imprimer : bulles propres et sauts de page automatiques',
      'Version Preuve comprise : page de garde avec participants et période, et empreinte SHA-256 de votre fichier original',
    ],
    cta: 'Débloquer et télécharger le PDF',
    reassure: ['Paiement unique (sans abonnement)', 'Traitement 100 % local dans votre navigateur (aucun envoi sur serveur)', 'Téléchargement immédiat'],
  },
  analyzer: {
    title: (app) => `Débloquez l’analyse complète de votre conversation ${app} et le PDF`,
    subtitle: () => 'Votre fichier a été analysé sur votre appareil. Voyez toutes les statistiques et téléchargez le PDF complet, sans limite de messages.',
    points: (n) => [
      'Statistiques complètes : part des messages de chacun, délai moyen de réponse, activité par heure et par jour, mots les plus utilisés',
      `Export PDF illimité : les ${n} messages en un seul fichier, mise en page claire, sans filigrane`,
      'Sans risque sur mobile : Apple Pay accepté, votre fichier reste sur cet appareil pendant le paiement',
    ],
    cta: 'Débloquer la version complète',
    reassure: ['Paiement unique (sans abonnement)', 'Traitement 100 % local dans votre navigateur (aucun envoi sur serveur)', 'Débloqué dès le paiement'],
  },
  downloadFull: 'Télécharger mon PDF complet',
  rest: (n) => `${n} autres messages dans le PDF complet`,
  metrics: (m, p, r) => `${m} messages · ≈ ${p} pages · ${r}`,
  statsLocked: 'Inclus dans l’analyse complète',
  proofSample: 'Voir un exemple de PDF Preuve',
};

export const paywallEs: PaywallStrings = {
  chat: {
    title: (app) => `Desbloquea tu PDF completo de ${app}`,
    subtitle: (p) => `Tu archivo ya está procesado y maquetado. Desbloquea las ${p} páginas para descargarlas al instante, sin marca de agua ni límite de mensajes.`,
    points: (n) => [
      `Exportación completa: los ${n} mensajes en orden cronológico, con fechas y horas exactas`,
      'Listo para imprimir: burbujas claras, indicación de archivos adjuntos y saltos de página automáticos',
      'Versión Prueba incluida: portada con participantes y periodo, y huella SHA-256 de tu archivo original',
    ],
    cta: 'Desbloquear y descargar el PDF',
    reassure: ['Pago único (sin suscripción)', 'Procesado en tu navegador (nunca se sube)', 'Descarga inmediata'],
  },
  analyzer: {
    title: (app) => `Desbloquea el análisis completo de tu chat de ${app} y el PDF`,
    subtitle: () => 'Tu archivo se analizó en tu dispositivo. Mira todas las estadísticas y descarga el PDF completo, sin límite de mensajes.',
    points: (n) => [
      'Estadísticas completas: reparto de mensajes por persona, tiempo medio de respuesta, actividad por hora y por día, palabras más usadas',
      `Exportación PDF sin límite: los ${n} mensajes en un solo archivo, maquetación clara, sin marca de agua`,
      'Seguro en el móvil: acepta Apple Pay y tu archivo se queda en este dispositivo durante el pago',
    ],
    cta: 'Desbloquear la versión completa',
    reassure: ['Pago único, sin suscripción', 'Tu chat se procesa en tu navegador, nunca se sube', 'Desbloqueo inmediato tras el pago'],
  },
  downloadFull: 'Descargar mi PDF completo',
  rest: (n) => `${n} mensajes más en el PDF completo`,
  metrics: (m, p, r) => `${m} mensajes · ≈ ${p} páginas · ${r}`,
  statsLocked: 'Incluido en el análisis completo',
  proofSample: 'Ver un ejemplo de PDF Prueba',
};

export const paywallPt: PaywallStrings = {
  chat: {
    title: (app) => `Desbloqueie seu PDF completo do ${app}`,
    subtitle: (p) => `Seu arquivo já foi processado e formatado. Desbloqueie as ${p} páginas para baixar na hora, sem marca d’água nem limite de mensagens.`,
    points: (n) => [
      `Exportação completa: as ${n} mensagens em ordem cronológica, com datas e horários exatos`,
      'Pronto para imprimir: balões limpos, indicação de anexos e quebras de página automáticas',
      'Versão Prova incluída: capa com participantes e período, e impressão digital SHA-256 do seu arquivo original',
    ],
    cta: 'Desbloquear e baixar o PDF',
    reassure: ['Pagamento único (sem assinatura)', 'Processado no seu navegador (nunca enviado)', 'Download imediato'],
  },
  analyzer: {
    title: (app) => `Desbloqueie a análise completa da sua conversa do ${app} e o PDF`,
    subtitle: () => 'Seu arquivo foi analisado no seu aparelho. Veja todas as estatísticas e baixe o PDF completo, sem limite de mensagens.',
    points: (n) => [
      'Estatísticas completas: parte das mensagens de cada pessoa, tempo médio de resposta, atividade por hora e por dia, palavras mais usadas',
      `Exportação em PDF sem limite: as ${n} mensagens num só arquivo, layout claro, sem marca d’água`,
      'Seguro no celular: aceita Apple Pay e o arquivo fica neste aparelho durante o pagamento',
    ],
    cta: 'Desbloquear a versão completa',
    reassure: ['Pagamento único, sem assinatura', 'A conversa é processada no seu navegador, nunca enviada', 'Liberado logo após o pagamento'],
  },
  downloadFull: 'Baixar meu PDF completo',
  rest: (n) => `Mais ${n} mensagens no PDF completo`,
  metrics: (m, p, r) => `${m} mensagens · ≈ ${p} páginas · ${r}`,
  statsLocked: 'Incluído na análise completa',
  proofSample: 'Ver um exemplo de PDF Prova',
};

export const paywallIt: PaywallStrings = {
  chat: {
    title: (app) => `Sblocca il tuo PDF completo di ${app}`,
    subtitle: (p) => `Il tuo file è già elaborato e impaginato. Sblocca tutte le ${p} pagine e scaricale subito, senza filigrana né limite di messaggi.`,
    points: (n) => [
      `Esportazione completa: tutti i ${n} messaggi in ordine cronologico, con date e orari esatti`,
      'Pronto per la stampa: fumetti puliti, indicazione degli allegati e interruzioni di pagina automatiche',
      'Versione Prova inclusa: copertina con partecipanti e periodo, e impronta SHA-256 del tuo file originale',
    ],
    cta: 'Sblocca e scarica il PDF',
    reassure: ['Pagamento unico (nessun abbonamento)', 'Elaborato nel tuo browser (mai caricato)', 'Download immediato'],
  },
  analyzer: {
    title: (app) => `Sblocca l’analisi completa della tua chat ${app} e il PDF`,
    subtitle: () => 'Il tuo file è stato analizzato sul tuo dispositivo. Vedi tutte le statistiche e scarica il PDF completo, senza limite di messaggi.',
    points: (n) => [
      'Statistiche complete: quota di messaggi di ciascuno, tempo medio di risposta, attività per ora e per giorno, parole più usate',
      `Esportazione PDF senza limiti: tutti i ${n} messaggi in un solo file, impaginazione chiara, senza filigrana`,
      'Sicuro sul telefono: accetta Apple Pay e il file resta su questo dispositivo durante il pagamento',
    ],
    cta: 'Sblocca la versione completa',
    reassure: ['Pagamento unico, nessun abbonamento', 'La chat è elaborata nel tuo browser, mai caricata', 'Sbloccato subito dopo il pagamento'],
  },
  downloadFull: 'Scarica il mio PDF completo',
  rest: (n) => `Altri ${n} messaggi nel PDF completo`,
  metrics: (m, p, r) => `${m} messaggi · ≈ ${p} pagine · ${r}`,
  statsLocked: 'Incluso nell’analisi completa',
  proofSample: 'Vedi un esempio di PDF Prova',
};

export const paywallDe: PaywallStrings = {
  chat: {
    title: (app) => `Schalte dein vollständiges ${app}-PDF frei`,
    subtitle: (p) => `Deine Datei ist eingelesen und formatiert. Schalte alle ${p} Seiten zum sofortigen Download frei – ohne Wasserzeichen, ohne Nachrichtenlimit.`,
    points: (n) => [
      `Vollständiger Export: alle ${n} Nachrichten in zeitlicher Reihenfolge, mit genauem Datum und Uhrzeit`,
      'Druckfertiges Layout: saubere Sprechblasen, Hinweise auf Anhänge und automatische Seitenumbrüche',
      'Beweis-Version inklusive: Deckblatt mit Teilnehmern und Zeitraum sowie SHA-256-Fingerabdruck deiner Originaldatei',
    ],
    cta: 'Freischalten und PDF herunterladen',
    reassure: ['Einmalzahlung (kein Abo)', 'Verarbeitung lokal im Browser (kein Upload)', 'Sofortiger Download'],
  },
  analyzer: {
    title: (app) => `Schalte die vollständige ${app}-Chatanalyse und das PDF frei`,
    subtitle: () => 'Deine Datei wurde auf deinem Gerät ausgewertet. Sieh dir alle Statistiken an und lade das vollständige PDF herunter, ohne Nachrichtenlimit.',
    points: (n) => [
      'Alle Statistiken: Nachrichtenanteil pro Person, durchschnittliche Antwortzeit, Aktivität nach Uhrzeit und Wochentag, häufigste Wörter',
      `PDF-Export ohne Limit: alle ${n} Nachrichten in einer Datei, klares Layout, ohne Wasserzeichen`,
      'Sicher auf dem Handy: Apple Pay möglich, die Datei bleibt während der Zahlung auf diesem Gerät',
    ],
    cta: 'Vollversion freischalten',
    reassure: ['Einmalzahlung, kein Abo', 'Der Chat wird im Browser verarbeitet, nie hochgeladen', 'Sofort nach der Zahlung freigeschaltet'],
  },
  downloadFull: 'Mein vollständiges PDF herunterladen',
  rest: (n) => `${n} weitere Nachrichten im vollständigen PDF`,
  metrics: (m, p, r) => `${m} Nachrichten · ≈ ${p} Seiten · ${r}`,
  statsLocked: 'In der vollständigen Analyse enthalten',
  proofSample: 'Beispiel für ein Beweis-PDF ansehen',
};

export const paywallJa: PaywallStrings = {
  chat: {
    title: (app) => `${app}トークの完全版PDFのロックを解除`,
    subtitle: (p) => `ファイルの読み込みとレイアウトは完了しています。全${p}ページをすぐにダウンロードできます。透かしなし、メッセージ数の上限なし。`,
    points: (n) => [
      `完全エクスポート：${n}件すべてのメッセージを時系列で、正確な日付と時刻つきで収録`,
      '印刷できるレイアウト：見やすい吹き出し、添付ファイルの表示、自動改ページ',
      '「証拠用」も込み：参加者と期間を記した表紙と、元ファイルのSHA-256ハッシュ値つき',
    ],
    cta: 'ロックを解除してPDFをダウンロード',
    reassure: ['1回払い（サブスクなし）', 'ブラウザ内で処理（アップロードなし）', 'すぐにダウンロード'],
  },
  analyzer: {
    title: (app) => `${app}トークの完全分析とPDFレポートのロックを解除`,
    subtitle: () => 'ファイルはお使いの端末で解析済みです。すべての統計を表示し、メッセージ数の上限なしでPDFをダウンロードできます。',
    points: (n) => [
      '完全な統計：メッセージの割合、平均返信時間、時間帯・曜日ごとのアクティビティ、よく使う言葉',
      `上限なしのPDF出力：${n}件すべてのメッセージを1つのファイルに、見やすいレイアウトで透かしなし`,
      'スマホでも安心：Apple Payに対応、決済中もファイルはこの端末に残ります',
    ],
    cta: '完全版のロックを解除',
    reassure: ['1回払い、サブスクなし', 'トークはブラウザ内で処理され、アップロードされません', '支払い後すぐに解除'],
  },
  downloadFull: '完全版PDFをダウンロード',
  rest: (n) => `完全版PDFにはさらに${n}件のメッセージ`,
  metrics: (m, p, r) => `${m}件のメッセージ · 約${p}ページ · ${r}`,
  statsLocked: '完全分析に含まれます',
  proofSample: '「証拠用」PDFの見本を見る',
};

export const paywallKo: PaywallStrings = {
  chat: {
    title: (app) => `${app} 대화 전체 PDF 잠금 해제`,
    subtitle: (p) => `파일 분석과 편집이 끝났습니다. ${p}페이지 전체를 바로 다운로드하세요. 워터마크 없음, 메시지 수 제한 없음.`,
    points: (n) => [
      `전체 내보내기: 메시지 ${n}개 전부를 시간순으로, 정확한 날짜와 시간과 함께`,
      '인쇄용 레이아웃: 깔끔한 말풍선, 첨부 파일 표시, 자동 페이지 나눔',
      '‘증거용’ 버전 포함: 참여자와 기간이 적힌 표지, 원본 파일의 SHA-256 해시값',
    ],
    cta: '잠금 해제하고 PDF 다운로드',
    reassure: ['1회 결제 (구독 아님)', '브라우저에서 처리 (업로드 없음)', '즉시 다운로드'],
  },
  analyzer: {
    title: (app) => `${app} 대화 전체 분석과 PDF 보고서 잠금 해제`,
    subtitle: () => '파일은 기기에서 분석되었습니다. 모든 통계를 확인하고 메시지 수 제한 없이 전체 PDF를 다운로드하세요.',
    points: (n) => [
      '전체 통계: 사람별 메시지 비율, 평균 답장 시간, 시간대·요일별 활동, 자주 쓴 단어',
      `제한 없는 PDF 내보내기: 메시지 ${n}개 전부를 한 파일에, 깔끔한 레이아웃, 워터마크 없음`,
      '휴대폰에서도 안심: Apple Pay 지원, 결제 중에도 파일은 이 기기에 남아 있습니다',
    ],
    cta: '전체 버전 잠금 해제',
    reassure: ['1회 결제, 구독 아님', '대화는 브라우저에서만 처리되고 업로드되지 않습니다', '결제 즉시 잠금 해제'],
  },
  downloadFull: '전체 PDF 다운로드',
  rest: (n) => `전체 PDF에 메시지 ${n}개 더`,
  metrics: (m, p, r) => `메시지 ${m}개 · 약 ${p}페이지 · ${r}`,
  statsLocked: '전체 분석에 포함',
  proofSample: '‘증거용’ PDF 예시 보기',
};

export const paywallTh: PaywallStrings = {
  chat: {
    title: (app) => `ปลดล็อก PDF แชท ${app} ฉบับเต็ม`,
    subtitle: (p) => `ไฟล์ของคุณอ่านและจัดหน้าเรียบร้อยแล้ว ปลดล็อกทั้ง ${p} หน้าเพื่อดาวน์โหลดทันที ไม่มีลายน้ำ ไม่จำกัดจำนวนข้อความ`,
    points: (n) => [
      `ส่งออกครบทุกข้อความ: ทั้ง ${n} ข้อความเรียงตามเวลา พร้อมวันที่และเวลาที่แน่นอน`,
      'พร้อมพิมพ์: บับเบิลแชทสะอาดตา ระบุไฟล์แนบ และแบ่งหน้าอัตโนมัติ',
      'รวมฉบับ “หลักฐาน”: หน้าปกแสดงผู้เข้าร่วมและช่วงเวลา พร้อมค่าแฮช SHA-256 ของไฟล์ต้นฉบับ',
    ],
    cta: 'ปลดล็อกและดาวน์โหลด PDF',
    reassure: ['จ่ายครั้งเดียว (ไม่ใช่สมาชิกรายเดือน)', 'ประมวลผลในเบราว์เซอร์ (ไม่อัปโหลด)', 'ดาวน์โหลดได้ทันที'],
  },
  analyzer: {
    title: (app) => `ปลดล็อกการวิเคราะห์แชท ${app} ฉบับเต็มและรายงาน PDF`,
    subtitle: () => 'ไฟล์ของคุณถูกวิเคราะห์บนอุปกรณ์แล้ว ดูสถิติทั้งหมดและดาวน์โหลด PDF ฉบับเต็มได้ ไม่จำกัดจำนวนข้อความ',
    points: (n) => [
      'สถิติครบถ้วน: สัดส่วนข้อความของแต่ละคน เวลาตอบกลับเฉลี่ย กิจกรรมตามชั่วโมงและวัน คำที่ใช้บ่อย',
      `ส่งออก PDF ไม่จำกัด: ทั้ง ${n} ข้อความในไฟล์เดียว จัดหน้าชัดเจน ไม่มีลายน้ำ`,
      'ปลอดภัยบนมือถือ: รองรับ Apple Pay และไฟล์อยู่บนอุปกรณ์นี้ระหว่างชำระเงิน',
    ],
    cta: 'ปลดล็อกฉบับเต็ม',
    reassure: ['จ่ายครั้งเดียว ไม่ใช่สมาชิกรายเดือน', 'แชทประมวลผลในเบราว์เซอร์เท่านั้น ไม่อัปโหลด', 'ปลดล็อกทันทีหลังชำระเงิน'],
  },
  downloadFull: 'ดาวน์โหลด PDF ฉบับเต็ม',
  rest: (n) => `อีก ${n} ข้อความใน PDF ฉบับเต็ม`,
  metrics: (m, p, r) => `${m} ข้อความ · ประมาณ ${p} หน้า · ${r}`,
  statsLocked: 'รวมอยู่ในการวิเคราะห์ฉบับเต็ม',
  proofSample: 'ดูตัวอย่าง PDF ฉบับ “หลักฐาน”',
};

export const paywallZhTw: PaywallStrings = {
  chat: {
    title: (app) => `解鎖完整的 ${app} 聊天紀錄 PDF`,
    subtitle: (p) => `檔案已完成解析與排版。解鎖全部 ${p} 頁並立即下載，無浮水印、無訊息數量限制。`,
    points: (n) => [
      `完整匯出：全部 ${n} 則訊息依時間排序，附精確日期與時間`,
      '可直接列印的版面：清楚的對話泡泡、附件標示與自動分頁',
      '含「證據版」：列出參與者與期間的封面，以及原始檔案的 SHA-256 雜湊值',
    ],
    cta: '解鎖並下載 PDF',
    reassure: ['一次性付費，非訂閱制', '僅在瀏覽器本機處理，不上傳伺服器', '立即下載'],
  },
  analyzer: {
    title: (app) => (app === 'LINE' ? '解鎖完整 LINE 聊天紀錄分析與 PDF 報告' : `解鎖完整 ${app} 聊天紀錄分析與 PDF 報告`),
    subtitle: () => '檔案已於您的裝置完成解析，立即查看完整互動數據並下載無限制 PDF。',
    points: (n) => [
      '完整數據分析：雙方訊息比例、平均回覆速度、活躍時段熱圖與常用詞彙統計',
      `無上限 PDF 匯出：一次匯出全部 ${n} 則對話，排版清晰、無浮水印`,
      '手機安心處理：支援 Apple Pay，結帳期間檔案安全保留於本機',
    ],
    cta: '立即解鎖完整版',
    reassure: ['一次性付費，非訂閱制', '對話紀錄僅在瀏覽器本機處理，不上傳伺服器', '付款後立即解鎖'],
  },
  downloadFull: '下載完整 PDF',
  rest: (n) => `完整 PDF 還有 ${n} 則訊息`,
  metrics: (m, p, r) => `${m} 則訊息 · 約 ${p} 頁 · ${r}`,
  statsLocked: '包含在完整分析中',
  proofSample: '查看「證據版」PDF 範例',
};

export const paywallAr: PaywallStrings = {
  chat: {
    title: (app) => `افتح ملف PDF الكامل لمحادثة ${app}`,
    subtitle: (p) => `تمت قراءة ملفك وتنسيقه. افتح كل الصفحات (${p}) للتنزيل فورًا، بلا علامة مائية ولا حد لعدد الرسائل.`,
    points: (n) => [
      `تصدير كامل: كل الرسائل (${n}) بترتيبها الزمني مع التاريخ والوقت بدقة`,
      'تنسيق جاهز للطباعة: فقاعات واضحة، إشارة إلى المرفقات، وفواصل صفحات تلقائية',
      'تشمل نسخة «دليل»: غلاف بالمشاركين والفترة، وبصمة SHA-256 لملفك الأصلي',
    ],
    cta: 'افتح ونزّل ملف PDF',
    reassure: ['دفعة واحدة (بلا اشتراك)', 'المعالجة داخل متصفحك (لا رفع لأي ملف)', 'تنزيل فوري'],
  },
  analyzer: {
    title: (app) => `افتح التحليل الكامل لمحادثة ${app} وتقرير PDF`,
    subtitle: () => 'تم تحليل ملفك على جهازك. اطّلع على كل الإحصاءات ونزّل ملف PDF الكامل بلا حد لعدد الرسائل.',
    points: (n) => [
      'إحصاءات كاملة: نصيب كل شخص من الرسائل، متوسط وقت الرد، النشاط حسب الساعة واليوم، الكلمات الأكثر استخدامًا',
      `تصدير PDF بلا حدود: كل الرسائل (${n}) في ملف واحد، تنسيق واضح، بلا علامة مائية`,
      'آمن على الهاتف: يدعم Apple Pay، ويبقى ملفك على هذا الجهاز أثناء الدفع',
    ],
    cta: 'افتح النسخة الكاملة',
    reassure: ['دفعة واحدة بلا اشتراك', 'تُعالج المحادثة داخل متصفحك ولا تُرفع أبدًا', 'يُفتح فور الدفع'],
  },
  downloadFull: 'نزّل ملف PDF الكامل',
  rest: (n) => `${n} رسالة أخرى في ملف PDF الكامل`,
  metrics: (m, p, r) => `${m} رسالة · نحو ${p} صفحة · ${r}`,
  statsLocked: 'ضمن التحليل الكامل',
  proofSample: 'شاهد نموذجًا من نسخة «دليل»',
};

export const paywallId: PaywallStrings = {
  chat: {
    title: (app) => `Buka PDF lengkap chat ${app} Anda`,
    subtitle: (p) => `File Anda sudah dibaca dan ditata. Buka semua ${p} halaman untuk diunduh langsung, tanpa watermark dan tanpa batas pesan.`,
    points: (n) => [
      `Ekspor lengkap: semua ${n} pesan sesuai urutan waktu, dengan tanggal dan jam yang tepat`,
      'Siap cetak: gelembung chat rapi, penanda lampiran, dan pergantian halaman otomatis',
      'Termasuk edisi “Bukti”: sampul berisi peserta dan periode, serta sidik jari SHA-256 file asli Anda',
    ],
    cta: 'Buka dan unduh PDF',
    reassure: ['Bayar sekali (tanpa langganan)', 'Diproses di browser Anda (tidak diunggah)', 'Unduh langsung'],
  },
  analyzer: {
    title: (app) => `Buka analisis lengkap chat ${app} dan laporan PDF`,
    subtitle: () => 'File Anda sudah dianalisis di perangkat Anda. Lihat semua statistik dan unduh PDF lengkap, tanpa batas pesan.',
    points: (n) => [
      'Statistik lengkap: porsi pesan tiap orang, rata-rata waktu balas, aktivitas per jam dan per hari, kata yang paling sering dipakai',
      `Ekspor PDF tanpa batas: semua ${n} pesan dalam satu file, tata letak rapi, tanpa watermark`,
      'Aman di ponsel: mendukung Apple Pay, dan file tetap di perangkat ini selama pembayaran',
    ],
    cta: 'Buka versi lengkap',
    reassure: ['Bayar sekali, tanpa langganan', 'Chat diproses di browser, tidak pernah diunggah', 'Langsung terbuka setelah pembayaran'],
  },
  downloadFull: 'Unduh PDF lengkap saya',
  rest: (n) => `${n} pesan lagi di PDF lengkap`,
  metrics: (m, p, r) => `${m} pesan · ± ${p} halaman · ${r}`,
  statsLocked: 'Termasuk dalam analisis lengkap',
  proofSample: 'Lihat contoh PDF edisi “Bukti”',
};

export const paywallTr: PaywallStrings = {
  chat: {
    title: (app) => `${app} sohbetinin tam PDF’ini aç`,
    subtitle: (p) => `Dosyan okundu ve düzenlendi. ${p} sayfanın tamamını hemen indir: filigran yok, mesaj sınırı yok.`,
    points: (n) => [
      `Eksiksiz dışa aktarma: ${n} mesajın tamamı, zaman sırasıyla, tam tarih ve saatleriyle`,
      'Yazdırmaya hazır düzen: temiz baloncuklar, ek göstergeleri ve otomatik sayfa sonları',
      '“Delil” sürümü dahil: katılımcıları ve dönemi gösteren kapak ile orijinal dosyanın SHA-256 parmak izi',
    ],
    cta: 'Kilidi aç ve PDF’i indir',
    reassure: ['Tek seferlik ödeme (abonelik yok)', 'Tarayıcında işlenir (yüklenmez)', 'Anında indirme'],
  },
  analyzer: {
    title: (app) => `${app} sohbetinin tam analizini ve PDF raporunu aç`,
    subtitle: () => 'Dosyan cihazında analiz edildi. Tüm istatistikleri gör ve tam PDF’i mesaj sınırı olmadan indir.',
    points: (n) => [
      'Tüm istatistikler: kişi başına mesaj oranı, ortalama yanıt süresi, saate ve güne göre etkinlik, en çok kullanılan kelimeler',
      `Sınırsız PDF dışa aktarma: ${n} mesajın tamamı tek dosyada, düzenli görünüm, filigran yok`,
      'Telefonda güvenli: Apple Pay desteklenir, ödeme sırasında dosyan bu cihazda kalır',
    ],
    cta: 'Tam sürümü aç',
    reassure: ['Tek seferlik ödeme, abonelik yok', 'Sohbet tarayıcında işlenir, asla yüklenmez', 'Ödemeden hemen sonra açılır'],
  },
  downloadFull: 'Tam PDF’imi indir',
  rest: (n) => `Tam PDF’te ${n} mesaj daha`,
  metrics: (m, p, r) => `${m} mesaj · ≈ ${p} sayfa · ${r}`,
  statsLocked: 'Tam analize dahil',
  proofSample: 'Örnek “Delil” PDF’ini gör',
};
