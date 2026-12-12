import type { Locale } from '@/config/site';

/**
 * A miniature of a real ConversaPDF page, shown in the hero: it says what the
 * tool makes faster than any sentence. Decorative, hidden from screen readers.
 */
type Msg = { who: string; text: string; time: string; me?: boolean; mark?: boolean; photo?: boolean };
type Sample = { file: string; day: string; msgs: Msg[]; page: string };

const samples: Record<Locale, Sample> = {
  'zh-tw': {
    file: 'LINE 聊天記錄：陳先生（房東）',
    day: '2026年9月3日 星期四',
    msgs: [
      { who: '陳', text: '您好，房子已經檢查完了，一切正常。', time: '18:02' },
      { who: '陳', text: '鑰匙放在信箱裡。', time: '18:03', photo: true },
      { who: '我', text: '太好了，那押金呢？', time: '18:05', me: true },
      { who: '陳', text: '押金 6 萬元，星期五一定退給您。', time: '18:07', mark: true },
      { who: '我', text: '好的，謝謝 🙏', time: '18:08', me: true },
    ],
    page: '第 4 頁，共 12 頁',
  },
  ar: {
    file: 'محادثة واتساب مع السيد خالد (المالك)',
    day: 'الخميس، 3 سبتمبر 2026',
    msgs: [
      { who: 'خالد', text: 'مرحباً، انتهيت من فحص الشقة. كل شيء على ما يرام.', time: '18:02' },
      { who: 'خالد', text: 'المفاتيح في صندوق البريد.', time: '18:03', photo: true },
      { who: 'أنا', text: 'ممتاز، وماذا عن مبلغ التأمين؟', time: '18:05', me: true },
      { who: 'خالد', text: 'سأعيد لك 900 يورو يوم الجمعة بلا تأخير.', time: '18:07', mark: true },
      { who: 'أنا', text: 'اتفقنا، شكراً 🙏', time: '18:08', me: true },
    ],
    page: 'صفحة 4 من 12',
  },
  id: {
    file: 'Chat WhatsApp dengan Pak Budi (pemilik kos)',
    day: 'Kamis, 3 September 2026',
    msgs: [
      { who: 'Budi', text: 'Halo, saya sudah cek kamarnya. Semuanya beres.', time: '18:02' },
      { who: 'Budi', text: 'Kuncinya ada di kotak surat.', time: '18:03', photo: true },
      { who: 'Saya', text: 'Baik, lalu uang jaminannya bagaimana?', time: '18:05', me: true },
      { who: 'Budi', text: 'Uang jaminan Rp 1.500.000 saya kembalikan hari Jumat, pasti.', time: '18:07', mark: true },
      { who: 'Saya', text: 'Siap, terima kasih 🙏', time: '18:08', me: true },
    ],
    page: 'Halaman 4 dari 12',
  },
  tr: {
    file: 'Mehmet Bey ile WhatsApp sohbeti (ev sahibi)',
    day: '3 Eylül 2026 Perşembe',
    msgs: [
      { who: 'Mehmet', text: 'Merhaba, daireyi kontrol ettim. Her şey yolunda.', time: '18:02' },
      { who: 'Mehmet', text: 'Anahtarlar posta kutusunda.', time: '18:03', photo: true },
      { who: 'Ben', text: 'Harika, peki depozito ne olacak?', time: '18:05', me: true },
      { who: 'Mehmet', text: '15.000 TL depozitoyu cuma günü mutlaka iade edeceğim.', time: '18:07', mark: true },
      { who: 'Ben', text: 'Tamam, teşekkürler 🙏', time: '18:08', me: true },
    ],
    page: 'Sayfa 4 / 12',
  },
  th: {
    file: 'แชท LINE กับ คุณสมชาย (เจ้าของห้อง)',
    day: 'พฤหัสบดีที่ 3 กันยายน 2026',
    msgs: [
      { who: 'สมชาย', text: 'สวัสดีครับ ตรวจห้องเรียบร้อยแล้ว ไม่มีปัญหาครับ', time: '18:02' },
      { who: 'สมชาย', text: 'กุญแจอยู่ในกล่องจดหมายนะครับ', time: '18:03', photo: true },
      { who: 'ฉัน', text: 'ขอบคุณค่ะ แล้วเงินประกันล่ะคะ', time: '18:05', me: true },
      { who: 'สมชาย', text: 'จะคืนเงินประกัน 9,000 บาทวันศุกร์แน่นอนครับ', time: '18:07', mark: true },
      { who: 'ฉัน', text: 'ได้ค่ะ ขอบคุณมากค่ะ 🙏', time: '18:08', me: true },
    ],
    page: 'หน้า 4 จาก 12',
  },
  ko: {
    file: '카카오톡 대화: 김 사장님 (집주인)',
    day: '2026년 9월 3일 목요일',
    msgs: [
      { who: '김', text: '안녕하세요, 집 확인 끝났습니다. 문제없어요.', time: '18:02' },
      { who: '김', text: '열쇠는 우편함에 넣어 둘게요.', time: '18:03', photo: true },
      { who: '나', text: '감사합니다. 보증금은 어떻게 되나요?', time: '18:05', me: true },
      { who: '김', text: '보증금 900만 원은 금요일에 꼭 돌려드리겠습니다.', time: '18:07', mark: true },
      { who: '나', text: '알겠습니다, 감사합니다 🙏', time: '18:08', me: true },
    ],
    page: '4 / 12 페이지',
  },
  ja: {
    file: 'LINEのトーク：田中さん（大家）',
    day: '2026年9月3日（木）',
    msgs: [
      { who: '田中', text: 'こんにちは。部屋の確認が終わりました。問題ありません。', time: '18:02' },
      { who: '田中', text: '鍵は郵便受けに入れておきます。', time: '18:03', photo: true },
      { who: '自分', text: 'ありがとうございます。敷金はどうなりますか？', time: '18:05', me: true },
      { who: '田中', text: '敷金の9万円は、金曜日に必ずお返しします。', time: '18:07', mark: true },
      { who: '自分', text: '承知しました、よろしくお願いします🙏', time: '18:08', me: true },
    ],
    page: '4 / 12 ページ',
  },
  es: {
    file: 'Chat de WhatsApp con Javier (casero)',
    day: 'jueves, 3 de septiembre de 2026',
    msgs: [
      { who: 'Javier', text: 'Hola, ya revisé el piso. Todo está perfecto.', time: '18:02' },
      { who: 'Javier', text: 'Las llaves, en el buzón.', time: '18:03', photo: true },
      { who: 'Yo', text: 'Genial, ¿y la fianza?', time: '18:05', me: true },
      { who: 'Javier', text: 'Te devuelvo los 900 € el viernes sin falta.', time: '18:07', mark: true },
      { who: 'Yo', text: 'Perfecto, gracias 🙏', time: '18:08', me: true },
    ],
    page: 'Página 4 de 12',
  },
  pt: {
    file: 'Conversa do WhatsApp com Rafael (locador)',
    day: 'quinta-feira, 3 de setembro de 2026',
    msgs: [
      { who: 'Rafael', text: 'Oi, vistoriei o apartamento. Está tudo certo.', time: '18:02' },
      { who: 'Rafael', text: 'As chaves estão na caixa de correio.', time: '18:03', photo: true },
      { who: 'Eu', text: 'Ótimo, e a caução?', time: '18:05', me: true },
      { who: 'Rafael', text: 'Devolvo os R$ 2.500 na sexta sem falta.', time: '18:07', mark: true },
      { who: 'Eu', text: 'Combinado, obrigado 🙏', time: '18:08', me: true },
    ],
    page: 'Página 4 de 12',
  },
  it: {
    file: 'Chat WhatsApp con Marco (proprietario)',
    day: 'giovedì 3 settembre 2026',
    msgs: [
      { who: 'Marco', text: 'Ciao, ho controllato l’appartamento. Tutto a posto.', time: '18:02' },
      { who: 'Marco', text: 'Le chiavi sono nella cassetta.', time: '18:03', photo: true },
      { who: 'Io', text: 'Perfetto, e la cauzione?', time: '18:05', me: true },
      { who: 'Marco', text: 'Ti ridò i 900 € venerdì senza falla.', time: '18:07', mark: true },
      { who: 'Io', text: 'Ok, grazie 🙏', time: '18:08', me: true },
    ],
    page: 'Pagina 4 di 12',
  },
  fr: {
    file: 'Discussion WhatsApp avec Julien (propriétaire)',
    day: 'jeudi 3 septembre 2026',
    msgs: [
      { who: 'Julien', text: 'Bonjour, j’ai fait l’état des lieux. Tout est parfait.', time: '18:02' },
      { who: 'Julien', text: 'Les clés sont dans la boîte aux lettres.', time: '18:03', photo: true },
      { who: 'Moi', text: 'Super, et pour la caution ?', time: '18:05', me: true },
      { who: 'Julien', text: 'Je vous rends les 900 € vendredi sans faute.', time: '18:07', mark: true },
      { who: 'Moi', text: 'Parfait, merci 🙏', time: '18:08', me: true },
    ],
    page: 'Page 4 sur 12',
  },
  de: {
    file: 'WhatsApp-Chat mit Thomas (Vermieter)',
    day: 'Donnerstag, 3. September 2026',
    msgs: [
      { who: 'Thomas', text: 'Hallo, ich habe die Wohnung abgenommen. Alles in Ordnung.', time: '18:02' },
      { who: 'Thomas', text: 'Die Schlüssel liegen im Briefkasten.', time: '18:03', photo: true },
      { who: 'Ich', text: 'Super, und die Kaution?', time: '18:05', me: true },
      { who: 'Thomas', text: 'Die 900 € überweise ich dir am Freitag, versprochen.', time: '18:07', mark: true },
      { who: 'Ich', text: 'Perfekt, danke 🙏', time: '18:08', me: true },
    ],
    page: 'Seite 4 von 12',
  },
  en: {
    file: 'WhatsApp Chat with Daniel (landlord)',
    day: 'Thursday, 3 September 2026',
    msgs: [
      { who: 'Daniel', text: 'Hi, I’ve checked the flat. Everything’s fine.', time: '18:02' },
      { who: 'Daniel', text: 'Keys are in the letterbox.', time: '18:03', photo: true },
      { who: 'Me', text: 'Great, and the deposit?', time: '18:05', me: true },
      { who: 'Daniel', text: 'I’ll send the £900 back on Friday, no problem.', time: '18:07', mark: true },
      { who: 'Me', text: 'Perfect, thanks 🙏', time: '18:08', me: true },
    ],
    page: 'Page 4 of 12',
  },
};

export default function SamplePage({ locale }: { locale: Locale }) {
  const s = samples[locale];
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[380px] select-none">
      <div className="room-halo " />
      {/* sheet underneath, so it reads as a stack of printed pages */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rtl:-translate-x-3 rounded-[6px] bg-sheet shadow-[0_1px_0_rgba(15,23,42,.04),0_10px_30px_-10px_rgba(15,23,42,.12)]" />
      <div className="relative flex aspect-[210/297] animate-settle flex-col rounded-[6px] bg-sheet px-6 pb-4 pt-5 font-doc text-[12.5px] leading-snug text-sheet-ink shadow-[0_1px_0_rgba(15,23,42,.04),0_30px_60px_-24px_rgba(15,23,42,.3)]">
        <div className="flex items-center justify-between border-b border-sheet-line pb-2 text-[10.5px] text-sheet-muted">
          <span className="truncate pe-3">{s.file}</span>
          <span className="font-bold text-sheet-muted">ConversaPDF</span>
        </div>
        <div className="my-3 self-center rounded-full bg-[#efe9de] px-3 py-0.5 text-[10.5px] text-sheet-muted">{s.day}</div>
        <div className="flex flex-1 flex-col gap-2">
          {s.msgs.map((m) => (
            <div key={m.time} className={`max-w-[78%] rounded-[10px] px-3 py-2 ${m.me ? 'self-end bg-sheet-tint' : 'self-start border border-sheet-line bg-sheet'}`}>
              {!m.me && <div className="mb-0.5 text-[10.5px] font-bold text-[#155741]">{m.who}</div>}
              {m.photo && (
                <svg viewBox="0 0 140 84" className="mb-1.5 block w-[140px] rounded-[6px]">
                  <rect width="140" height="84" fill="#dcebe3" />
                  <rect x="0" y="58" width="140" height="26" fill="#c9d8cf" />
                  <rect x="54" y="14" width="34" height="50" rx="2" fill="#f0f3ee" stroke="#b7c7bd" />
                  <circle cx="81" cy="40" r="2" fill="#155741" />
                  <rect x="18" y="20" width="22" height="18" rx="1.5" fill="#fff" opacity=".8" />
                  <rect x="100" y="22" width="24" height="30" rx="1.5" fill="#fff" opacity=".6" />
                </svg>
              )}
              <span className={m.mark ? 'marker animate-sweep' : undefined}>{m.text}</span>
              <div className="mt-0.5 text-end text-[10px] text-sheet-muted">{m.time}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-sheet-line pt-2 text-[10.5px] text-sheet-muted">
          <span>SHA-256 7f3a…c91e</span>
          <span>{s.page}</span>
        </div>
      </div>
    </div>
  );
}
