/**
 * Which extra fonts a chat needs, decided from the text itself. Noto Sans
 * (Latin, Greek, Cyrillic) is always there; the fonts below are only loaded
 * when a character of their alphabet appears, so a French chat never
 * downloads the 4 to 8 MB CJK files.
 */
export type FontScript = 'arabic' | 'thai' | 'jp' | 'kr' | 'tc' | 'sc';

/** Preferred Han font when the text has no kana or hangul to settle it (set from the page language). */
export type HanHint = 'jp' | 'kr' | 'tc' | 'sc';

const ARABIC = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
const THAI = /[฀-๿]/;
const KANA = /[぀-ヿㇰ-ㇿｦ-ﾟ]/;
const HANGUL = /[가-힯ᄀ-ᇿ㄰-㆏]/;
// Han ideographs (+ extension A, compatibility). CJK punctuation and full-width forms
// (　-〿, ＀-￯) are drawn by whichever CJK font is loaded, they never trigger one alone.
const HAN = /[㐀-䶿一-鿿豈-﫿]/;

/** Characters written differently in simplified and traditional Chinese: a few of the most frequent. */
const SIMPLIFIED = /[们这说国时个来对会学业后发还让为见现开关门问间电车马东书买卖该话语头长]/g;
/** Simplified-only forms that Japanese does not use (Japanese shares 国 会 学 来): safe to spot Chinese inside a Japanese chat. */
const SIMPLIFIED_NOT_JP = /[们这说时个对后还让为见现开关门问间电车马东书买卖该话语头长]/g;
const TRADITIONAL = /[們這說國時個來對會學業後發還讓為見現開關門問間電車馬東書買賣該話語頭長]/g;


/**
 * @param texts  every string that will be printed (names, messages, title, file names)
 * @param han    font to use for Han characters when nothing else decides
 */
export function detectScripts(texts: Iterable<string>, han?: HanHint): FontScript[] {
  let arabic = false;
  let thai = false;
  let kana = false;
  let hangul = false;
  let hanChars = false;
  let simplified = 0;
  let traditional = 0;
  let simplifiedNotJp = 0;
  for (const text of texts) {
    if (!text) continue;
    arabic ||= ARABIC.test(text);
    thai ||= THAI.test(text);
    kana ||= KANA.test(text);
    hangul ||= HANGUL.test(text);
    if (HAN.test(text)) {
      hanChars = true;
      if (!han || han === 'tc' || han === 'sc') {
        simplified += text.match(SIMPLIFIED)?.length ?? 0;
        traditional += text.match(TRADITIONAL)?.length ?? 0;
      }
      simplifiedNotJp += text.match(SIMPLIFIED_NOT_JP)?.length ?? 0;
    }
  }
  const out: FontScript[] = [];
  if (arabic) out.push('arabic');
  if (thai) out.push('thai');
  // Kana means Japanese (its font also draws the kanji); hangul means Korean.
  if (kana) out.push('jp');
  // Simplified Chinese mixed into a Japanese chat: the Japanese font lacks those forms.
  if (kana && simplifiedNotJp > 0) out.push('sc');
  if (hangul) out.push('kr');
  if (hanChars && !kana && !(hangul && !han)) {
    // Han characters alone: the page language when it is a CJK one, else the spelling used.
    const pick: FontScript = han === 'jp' || han === 'kr' ? han : han === 'tc' && traditional >= simplified ? 'tc' : simplified > traditional ? 'sc' : traditional > 0 ? 'tc' : (han ?? 'sc');
    if (!out.includes(pick)) out.push(pick);
  }
  return out;
}

/** Right-to-left paragraph: the first letter with a strong direction is Arabic or Hebrew. */
export function isRtlText(text: string): boolean {
  for (const ch of text) {
    if (/[֐-ࣿיִ-﷿ﹰ-﻿]/.test(ch)) return true;
    if (/\p{L}/u.test(ch)) return false;
  }
  return false;
}

/**
 * Works around a react-pdf bug: an alef or waw/yeh carrying a hamza or madda
 * (أ إ آ ؤ ئ) loses its base letter when it starts a word, leaving a stray
 * mark. An invisible Arabic letter mark (U+061C) in front of it avoids the
 * bug and changes nothing on screen. Only for text drawn in the PDF.
 */
export function shapeArabic(text: string): string {
  return /[\u0622-\u0626]/.test(text) ? text.replace(/[\u0622-\u0626]/g, '\u061C$&') : text;
}
