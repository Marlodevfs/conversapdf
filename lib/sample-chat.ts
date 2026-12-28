import type { Locale } from '@/config/site';
import { intlLocale } from '@/lib/i18n/intl';

/**
 * The short landlord chat of the hero's sample page, in each language. It is also
 * the start of the "try with a sample" file (lib/sample-file.ts).
 */
export type SampleMsg = { who: string; text: string; time: string; me?: boolean; mark?: boolean; amount?: string; photo?: boolean };
export type Sample = { file: string; msgs: SampleMsg[] };

/** One date everywhere: the sample page, the "try with a sample" export and its PDF. */
export const SAMPLE_DATE = Date.UTC(2026, 8, 17);
/** The sample's date written in full, as the PDF writes it. */
export const sampleDay = (locale: Locale) => new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'full' }).format(SAMPLE_DATE);
/** Second of each sample message, as in the export (the evidence PDF prints them). */
export const sampleSecond = [14, 9, 32, 41, 50];
/** The evidence PDF of the sample: cover page, then the messages. The page shown is their first. */
export const SAMPLE_PAGES = 3;

export const samples: Record<Locale, Sample> = {
  'zh-tw': {
    file: 'LINE 聊天記錄：陳先生（房東）',
    msgs: [
      { who: '陳', text: '您好，房子已經檢查完了，一切正常。', time: '18:02' },
      { who: '陳', text: '鑰匙放在信箱裡。', time: '18:03', photo: true },
      { who: '我', text: '太好了，那押金呢？', time: '18:05', me: true },
      { who: '陳', text: '押金 6 萬元，星期五一定退給您。', time: '18:07', mark: true, amount: '6 萬元' },
      { who: '我', text: '好的，謝謝 🙏', time: '18:08', me: true },
    ],
  },
  ar: {
    file: 'محادثة واتساب مع السيد خالد (المالك)',
    msgs: [
      { who: 'خالد', text: 'مرحباً، انتهيت من فحص الشقة. كل شيء على ما يرام.', time: '18:02' },
      { who: 'خالد', text: 'المفاتيح في صندوق البريد.', time: '18:03', photo: true },
      { who: 'أنا', text: 'ممتاز، وماذا عن مبلغ التأمين؟', time: '18:05', me: true },
      { who: 'خالد', text: 'سأعيد لك 900 يورو يوم الجمعة بلا تأخير.', time: '18:07', mark: true, amount: '900 يورو' },
      { who: 'أنا', text: 'اتفقنا، شكراً 🙏', time: '18:08', me: true },
    ],
  },
  id: {
    file: 'Chat WhatsApp dengan Pak Budi (pemilik kos)',
    msgs: [
      { who: 'Budi', text: 'Halo, saya sudah cek kamarnya. Semuanya beres.', time: '18:02' },
      { who: 'Budi', text: 'Kuncinya ada di kotak surat.', time: '18:03', photo: true },
      { who: 'Saya', text: 'Baik, lalu uang jaminannya bagaimana?', time: '18:05', me: true },
      { who: 'Budi', text: 'Uang jaminan Rp 1.500.000 saya kembalikan hari Jumat, pasti.', time: '18:07', mark: true, amount: 'Rp 1.500.000' },
      { who: 'Saya', text: 'Siap, terima kasih 🙏', time: '18:08', me: true },
    ],
  },
  tr: {
    file: 'Mehmet Bey ile WhatsApp sohbeti (ev sahibi)',
    msgs: [
      { who: 'Mehmet', text: 'Merhaba, daireyi kontrol ettim. Her şey yolunda.', time: '18:02' },
      { who: 'Mehmet', text: 'Anahtarlar posta kutusunda.', time: '18:03', photo: true },
      { who: 'Ben', text: 'Harika, peki depozito ne olacak?', time: '18:05', me: true },
      { who: 'Mehmet', text: '15.000 TL depozitoyu cuma günü mutlaka iade edeceğim.', time: '18:07', mark: true, amount: '15.000 TL' },
      { who: 'Ben', text: 'Tamam, teşekkürler 🙏', time: '18:08', me: true },
    ],
  },
  th: {
    file: 'แชท LINE กับ คุณสมชาย (เจ้าของห้อง)',
    msgs: [
      { who: 'สมชาย', text: 'สวัสดีครับ ตรวจห้องเรียบร้อยแล้ว ไม่มีปัญหาครับ', time: '18:02' },
      { who: 'สมชาย', text: 'กุญแจอยู่ในกล่องจดหมายนะครับ', time: '18:03', photo: true },
      { who: 'ฉัน', text: 'ขอบคุณค่ะ แล้วเงินประกันล่ะคะ', time: '18:05', me: true },
      { who: 'สมชาย', text: 'จะคืนเงินประกัน 9,000 บาทวันศุกร์แน่นอนครับ', time: '18:07', mark: true, amount: '9,000 บาท' },
      { who: 'ฉัน', text: 'ได้ค่ะ ขอบคุณมากค่ะ 🙏', time: '18:08', me: true },
    ],
  },
  ko: {
    file: '카카오톡 대화: 김 사장님 (집주인)',
    msgs: [
      { who: '김', text: '안녕하세요, 집 확인 끝났습니다. 문제없어요.', time: '18:02' },
      { who: '김', text: '열쇠는 우편함에 넣어 둘게요.', time: '18:03', photo: true },
      { who: '나', text: '감사합니다. 보증금은 어떻게 되나요?', time: '18:05', me: true },
      { who: '김', text: '보증금 900만 원은 금요일에 꼭 돌려드리겠습니다.', time: '18:07', mark: true, amount: '900만 원' },
      { who: '나', text: '알겠습니다, 감사합니다 🙏', time: '18:08', me: true },
    ],
  },
  ja: {
    file: 'LINEのトーク：田中さん（大家）',
    msgs: [
      { who: '田中', text: 'こんにちは。部屋の確認が終わりました。問題ありません。', time: '18:02' },
      { who: '田中', text: '鍵は郵便受けに入れておきます。', time: '18:03', photo: true },
      { who: '自分', text: 'ありがとうございます。敷金はどうなりますか？', time: '18:05', me: true },
      { who: '田中', text: '敷金の9万円は、金曜日に必ずお返しします。', time: '18:07', mark: true, amount: '9万円' },
      { who: '自分', text: '承知しました、よろしくお願いします🙏', time: '18:08', me: true },
    ],
  },
  es: {
    file: 'Chat de WhatsApp con Javier (casero)',
    msgs: [
      { who: 'Javier', text: 'Hola, ya revisé el piso. Todo está perfecto.', time: '18:02' },
      { who: 'Javier', text: 'Las llaves, en el buzón.', time: '18:03', photo: true },
      { who: 'Yo', text: 'Genial, ¿y la fianza?', time: '18:05', me: true },
      { who: 'Javier', text: 'Te devuelvo los 900 € el viernes sin falta.', time: '18:07', mark: true, amount: '900 €' },
      { who: 'Yo', text: 'Perfecto, gracias 🙏', time: '18:08', me: true },
    ],
  },
  pt: {
    file: 'Conversa do WhatsApp com Rafael (locador)',
    msgs: [
      { who: 'Rafael', text: 'Oi, vistoriei o apartamento. Está tudo certo.', time: '18:02' },
      { who: 'Rafael', text: 'As chaves estão na caixa de correio.', time: '18:03', photo: true },
      { who: 'Eu', text: 'Ótimo, e a caução?', time: '18:05', me: true },
      { who: 'Rafael', text: 'Devolvo os R$ 2.500 na sexta sem falta.', time: '18:07', mark: true, amount: 'R$ 2.500' },
      { who: 'Eu', text: 'Combinado, obrigado 🙏', time: '18:08', me: true },
    ],
  },
  it: {
    file: 'Chat WhatsApp con Marco (proprietario)',
    msgs: [
      { who: 'Marco', text: 'Ciao, ho controllato l’appartamento. Tutto a posto.', time: '18:02' },
      { who: 'Marco', text: 'Le chiavi sono nella cassetta.', time: '18:03', photo: true },
      { who: 'Io', text: 'Perfetto, e la cauzione?', time: '18:05', me: true },
      { who: 'Marco', text: 'Ti ridò i 900 € venerdì senza falla.', time: '18:07', mark: true, amount: '900 €' },
      { who: 'Io', text: 'Ok, grazie 🙏', time: '18:08', me: true },
    ],
  },
  fr: {
    file: 'Discussion WhatsApp avec Julien (propriétaire)',
    msgs: [
      { who: 'Julien', text: 'Bonjour, j’ai fait l’état des lieux. Tout est parfait.', time: '18:02' },
      { who: 'Julien', text: 'Les clés sont dans la boîte aux lettres.', time: '18:03', photo: true },
      { who: 'Moi', text: 'Super, et pour la caution ?', time: '18:05', me: true },
      { who: 'Julien', text: 'Je vous rends les 900 € vendredi sans faute.', time: '18:07', mark: true, amount: '900 €' },
      { who: 'Moi', text: 'Parfait, merci 🙏', time: '18:08', me: true },
    ],
  },
  de: {
    file: 'WhatsApp-Chat mit Thomas (Vermieter)',
    msgs: [
      { who: 'Thomas', text: 'Hallo, ich habe die Wohnung abgenommen. Alles in Ordnung.', time: '18:02' },
      { who: 'Thomas', text: 'Die Schlüssel liegen im Briefkasten.', time: '18:03', photo: true },
      { who: 'Ich', text: 'Super, und die Kaution?', time: '18:05', me: true },
      { who: 'Thomas', text: 'Die 900 € überweise ich dir am Freitag, versprochen.', time: '18:07', mark: true, amount: '900 €' },
      { who: 'Ich', text: 'Perfekt, danke 🙏', time: '18:08', me: true },
    ],
  },
  en: {
    file: 'WhatsApp Chat with Daniel (landlord)',
    msgs: [
      { who: 'Daniel', text: 'Hi, I’ve checked the flat. Everything’s fine.', time: '18:02' },
      { who: 'Daniel', text: 'Keys are in the letterbox.', time: '18:03', photo: true },
      { who: 'Me', text: 'Great, and the deposit?', time: '18:05', me: true },
      { who: 'Daniel', text: 'I’ll send the €900 back on Friday, no problem.', time: '18:07', mark: true, amount: '€900' },
      { who: 'Me', text: 'Perfect, thanks 🙏', time: '18:08', me: true },
    ],
  },
};

/** The weeks after, only in the sample file: tenant, landlord, tenant, landlord, tenant. */
export const sampleFollowUp: Record<Locale, [string, string, string, string, string]> = {
  'zh-tw': ['您好，我還沒收到押金。', '不好意思，我這週處理。', '還是沒收到，可以告訴我確切日期嗎？', '10 月 5 日前會全額退還。', '好的，我會保留這段對話作為紀錄。'],
  ar: ['مرحباً، لم يصلني مبلغ التأمين بعد.', 'أعتذر، سأحوّله هذا الأسبوع.', 'لم يصل شيء حتى الآن. هل يمكنك تأكيد الموعد؟', 'سيصلك المبلغ كاملاً قبل 5 أكتوبر.', 'شكراً، سأحتفظ بهذه المحادثة.'],
  id: ['Halo, uang jaminannya belum saya terima.', 'Maaf, saya urus minggu ini.', 'Masih belum masuk. Bisa pastikan tanggalnya?', 'Paling lambat 5 Oktober, jumlah penuh.', 'Baik, percakapan ini saya simpan.'],
  tr: ['Merhaba, depozito henüz gelmedi.', 'Kusura bakmayın, bu hafta hallediyorum.', 'Hâlâ gelmedi. Kesin tarihi yazar mısınız?', 'En geç 5 Ekim’de, tamamını göndereceğim.', 'Teşekkürler, bu yazışmayı saklıyorum.'],
  th: ['สวัสดีค่ะ ยังไม่ได้รับเงินประกันเลยค่ะ', 'ขอโทษครับ จะจัดการภายในสัปดาห์นี้ครับ', 'ยังไม่ได้รับเลยค่ะ ช่วยยืนยันวันที่ได้ไหมคะ', 'ภายในวันที่ 5 ตุลาคม เต็มจำนวนครับ', 'ขอบคุณค่ะ จะเก็บแชทนี้ไว้นะคะ'],
  ko: ['안녕하세요, 보증금이 아직 안 들어왔어요.', '죄송합니다. 이번 주 안에 처리할게요.', '아직도 못 받았습니다. 정확한 날짜를 알려 주시겠어요?', '10월 5일까지 전액 보내드리겠습니다.', '감사합니다. 이 대화는 보관해 둘게요.'],
  ja: ['こんにちは。敷金がまだ届いていません。', '申し訳ありません。今週中に対応します。', 'まだ届いていません。日付を教えていただけますか？', '10月5日までに全額お返しします。', 'ありがとうございます。このトークは保存しておきます。'],
  es: ['Hola, todavía no he recibido la fianza.', 'Perdona, lo hago esta semana.', 'Sigue sin llegar. ¿Me confirmas la fecha por escrito?', 'Antes del 5 de octubre, el importe completo.', 'Gracias, guardo esta conversación.'],
  pt: ['Oi, ainda não recebi a caução.', 'Desculpe, resolvo esta semana.', 'Ainda não caiu. Pode confirmar a data por escrito?', 'Até 5 de outubro, o valor completo.', 'Obrigado, vou guardar esta conversa.'],
  it: ['Ciao, non ho ancora ricevuto la cauzione.', 'Scusa, ci penso questa settimana.', 'Ancora niente. Mi confermi la data per iscritto?', 'Entro il 5 ottobre, l’importo completo.', 'Grazie, conservo questa chat.'],
  fr: ['Bonjour, je n’ai toujours pas reçu la caution.', 'Désolé, je m’en occupe cette semaine.', 'Toujours rien. Pouvez-vous me confirmer la date par écrit ?', 'Avant le 5 octobre, la somme complète.', 'Merci, je garde cette conversation.'],
  de: ['Hallo, die Kaution ist noch nicht da.', 'Tut mir leid, ich kümmere mich diese Woche darum.', 'Immer noch nichts. Kannst du mir das Datum schriftlich bestätigen?', 'Bis zum 5. Oktober, der volle Betrag.', 'Danke, ich hebe diesen Chat auf.'],
  en: ['Hi, I still haven’t received the deposit.', 'Sorry, I’ll sort it out this week.', 'Still nothing. Can you confirm the date in writing?', 'By 5 October, the full amount.', 'Thanks, I’m keeping this chat.'],
};

/** What the sample photo (public/sample/keys.jpg) shows, for its alt text. */
export const photoAlt: Record<Locale, string> = {
  es: 'Llave de piso con etiqueta blanca en un buzón gris abierto',
  pt: 'Chave de apartamento com etiqueta branca em uma caixa de correio cinza aberta',
  it: 'Chiave di casa con etichetta bianca in una cassetta della posta grigia aperta',
  fr: 'Clé d’appartement avec étiquette blanche dans une boîte aux lettres grise ouverte',
  de: 'Wohnungsschlüssel mit weißem Anhänger in einem offenen grauen Briefkasten',
  en: 'Flat key with a white tag in an open grey letterbox',
  ja: '開いた灰色の郵便受けに入った、白いタグ付きの部屋の鍵',
  ko: '열린 회색 우편함에 놓인 흰 태그가 달린 집 열쇠',
  th: 'กุญแจห้องพร้อมป้ายสีขาวในตู้จดหมายสีเทาที่เปิดอยู่',
  'zh-tw': '打開的灰色信箱裡有一把附白色吊牌的住家鑰匙',
  ar: 'مفتاح شقة ببطاقة بيضاء داخل صندوق بريد رمادي مفتوح',
  id: 'Kunci apartemen berlabel putih di kotak surat abu-abu yang terbuka',
  tr: 'Açık gri posta kutusunda beyaz etiketli daire anahtarı',
};

/** Button that plays the sample page's animation again. */
export const replayLabel: Record<Locale, string> = {
  es: 'Repetir',
  pt: 'Repetir',
  it: 'Rivedi',
  fr: 'Rejouer',
  de: 'Nochmal abspielen',
  en: 'Replay',
  ja: 'もう一度見る',
  ko: '다시 보기',
  th: 'ดูอีกครั้ง',
  'zh-tw': '重播',
  ar: 'إعادة العرض',
  id: 'Putar ulang',
  tr: 'Tekrar oynat',
};

/** Start and end of the SHA-256 of each sample export (checked by scripts/test-sample.ts). */
export const sampleHash: Record<Locale, string> = {
  es: 'fe24…f8db', pt: '08f8…678c', it: '6f46…4b85', fr: '2503…1cba', de: '7537…1684', en: 'a8ad…eaea',
  ja: '8178…5a44', ko: '922f…48eb', th: 'd1bd…ad52', 'zh-tw': '5414…45e8', ar: 'ac60…f62f', id: 'a730…1f01', tr: '6d53…bd8a',
};
