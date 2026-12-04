import { Font } from '@react-pdf/renderer';
import { detectScripts, type FontScript, type HanHint } from './scripts';

let registered = false;

/**
 * Noto Sans covers Latin (all accents), Greek and Cyrillic. Emojis are drawn
 * from self-hosted Twemoji images (CC-BY 4.0, credited in the site footer),
 * so no third-party server is contacted while the PDF is built.
 *
 * @param assetBase  "" in the browser (files served from /public), or the
 *                   absolute path of the public folder in Node tests.
 */
export function registerPdfFonts(assetBase = '') {
  if (registered) return;
  registered = true;
  Font.registerHyphenationCallback((word) => [word]);
  Font.register({
    family: 'Noto',
    fonts: [
      { src: `${assetBase}/fonts/NotoSans_400Regular.ttf`, fontWeight: 'normal' },
      { src: `${assetBase}/fonts/NotoSans_400Regular_Italic.ttf`, fontStyle: 'italic' },
      { src: `${assetBase}/fonts/NotoSans_700Bold.ttf`, fontWeight: 'bold' },
    ],
  });
  Font.registerEmojiSource({ builder: (code: string) => `${assetBase}/emoji/${code}.png` } as any);
}

/** Font family and files of each extra alphabet. CJK has no bold file: bold text falls back to regular. */
const EXTRA: Record<FontScript, { family: string; fonts: { file: string; fontWeight?: 'normal' | 'bold' }[] }> = {
  arabic: { family: 'NotoArabic', fonts: [{ file: 'NotoSansArabic-Regular.ttf', fontWeight: 'normal' }, { file: 'NotoSansArabic-Bold.ttf', fontWeight: 'bold' }] },
  thai: { family: 'NotoThai', fonts: [{ file: 'NotoSansThai-Regular.ttf', fontWeight: 'normal' }, { file: 'NotoSansThai-Bold.ttf', fontWeight: 'bold' }] },
  jp: { family: 'NotoJP', fonts: [{ file: 'NotoSansJP-Regular.otf' }] },
  kr: { family: 'NotoKR', fonts: [{ file: 'NotoSansKR-Regular.otf' }] },
  tc: { family: 'NotoTC', fonts: [{ file: 'NotoSansTC-Regular.otf' }] },
  sc: { family: 'NotoSC', fonts: [{ file: 'NotoSansSC-Regular.otf' }] },
};

/** Han font to prefer when a chat holds only Han characters, from the page language. */
export const hanHintFor = (locale: string): HanHint | undefined => ({ ja: 'jp', ko: 'kr', 'zh-tw': 'tc' } as Record<string, HanHint>)[locale];

const registeredExtra = new Set<FontScript>();

/**
 * Registers the fonts a chat needs beyond Noto Sans and returns the font stack
 * to give to the document (`fontFamily`). react-pdf reads every family of the
 * stack for every piece of text, so only the alphabets found in `texts` are
 * included: nothing heavy is fetched for a chat that does not need it.
 * Files come from this site's own /fonts folder, no third party is contacted.
 */
export function fontStackFor(texts: Iterable<string>, opts: { assetBase?: string; han?: HanHint } = {}): string[] {
  const base = opts.assetBase ?? '';
  const stack = ['Noto'];
  for (const script of detectScripts(texts, opts.han)) {
    const { family, fonts } = EXTRA[script];
    if (!registeredExtra.has(script)) {
      registeredExtra.add(script);
      Font.register({ family, fonts: fonts.map((f) => ({ src: `${base}/fonts/${f.file}`, ...(f.fontWeight ? { fontWeight: f.fontWeight } : {}) })) });
    }
    stack.push(family);
  }
  return stack;
}
