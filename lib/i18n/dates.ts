import type { Locale } from '@/config/site';

/**
 * Shown under the chat summary when the export does not say whether its dates are
 * day/month or month/day (every day is 12 or less) and the order had to be guessed.
 * `first` is the date of the first message, already formatted.
 */
export interface DateCheckStrings {
  note: (first: string) => string;
  swap: string;
}

export const dateCheckEs: DateCheckStrings = {
    note: (d) => `Comprueba las fechas: el archivo no indica si va primero el día o el mes. El primer mensaje aparece el ${d}.`,
    swap: 'Invertir día y mes',
  };

export const dateCheckPt: DateCheckStrings = {
    note: (d) => `Confira as datas: o arquivo não indica se o dia ou o mês vem primeiro. A primeira mensagem aparece em ${d}.`,
    swap: 'Inverter dia e mês',
  };

export const dateCheckIt: DateCheckStrings = {
    note: (d) => `Controlla le date: il file non indica se viene prima il giorno o il mese. Il primo messaggio risulta del ${d}.`,
    swap: 'Inverti giorno e mese',
  };

export const dateCheckFr: DateCheckStrings = {
    note: (d) => `Vérifiez les dates : le fichier n’indique pas si le jour ou le mois vient en premier. Le premier message est daté du ${d}.`,
    swap: 'Inverser jour et mois',
  };

export const dateCheckDe: DateCheckStrings = {
    note: (d) => `Bitte Datum prüfen: Die Datei sagt nicht, ob zuerst der Tag oder der Monat steht. Die erste Nachricht ist vom ${d}.`,
    swap: 'Tag und Monat tauschen',
  };

export const dateCheckEn: DateCheckStrings = {
    note: (d) => `Check the dates: the file doesn’t say whether the day or the month comes first. The first message shows as ${d}.`,
    swap: 'Swap day and month',
  };

export const dateCheckJa: DateCheckStrings = {
    note: (d) => `日付をご確認ください。ファイルからは日と月の順番が判断できません。最初のメッセージは${d}と表示されています。`,
    swap: '日と月を入れ替える',
  };

export const dateCheckKo: DateCheckStrings = {
    note: (d) => `날짜를 확인해 주세요. 파일만으로는 일과 월의 순서를 알 수 없습니다. 첫 메시지 날짜는 ${d}입니다.`,
    swap: '일과 월 바꾸기',
  };

export const dateCheckTh: DateCheckStrings = {
    note: (d) => `โปรดตรวจสอบวันที่: ไฟล์ไม่ได้ระบุว่าวันหรือเดือนมาก่อน ข้อความแรกแสดงเป็นวันที่ ${d}`,
    swap: 'สลับวันและเดือน',
  };

export const dateCheckZhTw: DateCheckStrings = {
    note: (d) => `請確認日期：檔案無法判斷日期是「日/月」還是「月/日」。第一則訊息顯示為 ${d}。`,
    swap: '對調日與月',
  };

export const dateCheckAr: DateCheckStrings = {
    note: (d) => `تحقّق من التواريخ: لا يوضّح الملف ما إذا كان اليوم أو الشهر أولاً. تظهر الرسالة الأولى بتاريخ ${d}.`,
    swap: 'تبديل اليوم والشهر',
  };

export const dateCheckId: DateCheckStrings = {
    note: (d) => `Periksa tanggalnya: file tidak menunjukkan apakah hari atau bulan yang lebih dulu. Pesan pertama tercatat ${d}.`,
    swap: 'Tukar hari dan bulan',
  };

export const dateCheckTr: DateCheckStrings = {
    note: (d) => `Tarihleri kontrol edin: dosya önce günün mü ayın mı geldiğini belirtmiyor. İlk mesaj ${d} olarak görünüyor.`,
    swap: 'Gün ve ayı değiştir',
  };

export const dateCheck: Record<Locale, DateCheckStrings> = {
  es: dateCheckEs,
  pt: dateCheckPt,
  it: dateCheckIt,
  fr: dateCheckFr,
  de: dateCheckDe,
  en: dateCheckEn,
  ja: dateCheckJa,
  ko: dateCheckKo,
  th: dateCheckTh,
  'zh-tw': dateCheckZhTw,
  ar: dateCheckAr,
  id: dateCheckId,
  tr: dateCheckTr,
};
