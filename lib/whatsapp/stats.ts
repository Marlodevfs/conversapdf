import type { ChatMessage } from './parse';

/** Chat statistics, computed locally from a parsed export. Times are wall-clock values stored as UTC. */
export interface AuthorStats {
  name: string;
  messages: number;
  words: number;
  media: number;
  emojis: number;
  starts: number;
  /** Median reply time in ms, or null if this person never replied within the window. */
  replyMs: number | null;
}

export interface ChatStats {
  messages: number;
  words: number;
  media: number;
  deleted: number;
  first: number;
  last: number;
  spanDays: number;
  activeDays: number;
  longestStreak: number;
  busiestDay: { day: number; count: number } | null;
  byHour: number[];
  /** Monday first. */
  byWeekday: number[];
  topEmojis: { emoji: string; count: number }[];
  /** Most used words, small words of the common languages left out. */
  topWords: { word: string; count: number }[];
  authors: AuthorStats[];
}

/** What the analyzer shows before the full statistics are unlocked. */
export interface BasicStats {
  messages: number;
  words: number;
  first: number;
  last: number;
  spanDays: number;
}

const NEW_CONVERSATION_GAP = 6 * 3600e3;
const REPLY_WINDOW = 12 * 3600e3;
const DAY = 86400e3;
const PICTO = /\p{Extended_Pictographic}/u;

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;

export function emojisIn(text: string): string[] {
  if (!PICTO.test(text)) return [];
  const parts = segmenter ? Array.from(segmenter.segment(text), (s) => s.segment) : Array.from(text);
  // Skin tones and hair modifiers stay attached; keep the base emoji so 👍 and 👍🏽 count together.
  return parts.filter((g) => PICTO.test(g)).map((g) => g.replace(/[\u{1F3FB}-\u{1F3FF}]/gu, ''));
}

const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const wordSegmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;
/** Japanese, Chinese and Thai have no spaces between words: the browser's dictionary-based segmenter counts them. */
const NO_SPACES = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u;

export const wordCount = (text: string) => {
  if (wordSegmenter && NO_SPACES.test(text)) {
    let n = 0;
    for (const s of wordSegmenter.segment(text)) if (s.isWordLike) n++;
    return n;
  }
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
};

/** Small words of the site's languages, never worth a place among the most used words. */
const STOP = new Set(
  (
    'the and you for that this with have are was but not your just what all can get will one out about there they them then when its it’s it\'s i’m i\'m don’t don\'t yes yeah okay haha lol ' +
    'les des une que qui est pas pour dans sur avec mais vous nous tout ça cest c’est c\'est j’ai j\'ai ton ta tes mes mon les aux ils elle elles ont été être fait bien oui non très plus ' +
    'los las del una que por con para pero como más mis tus sus muy este esta eso está estoy sí ' +
    'uma com para não mas como mais você está isso esse essa meu minha sim ' +
    'che per con una non sono come anche mi ti ci della delle questo questa sì ' +
    'und die der das ist nicht ich du sie wir ein eine mit auf für aber auch noch schon mal ja nein ' +
    'yang dan ini itu aku kamu saya tidak ada ya sudah juga dengan untuk ' +
    'bir ve bu da de ne mi ben sen çok için ama gibi var yok evet ' +
    'و في من على أن إلى ما لا هذا مع ' +
    '我們 你們 他們 就是 還是 可以 什麼 沒有 這個 那個 因為 所以 但是 如果 已經 現在 知道 不是 一個 自己 時候 真的 覺得 然後 一下 怎麼 這樣 那麼 我的 你的 ' +
    'する して いる ある です ます それ これ あの その この から まで よう こと もの ない' +
    ' 그래 그리고 근데 진짜 이거 그거 나는 너는 ' +
    'ที่ และ ไม่ เป็น ได้ ให้ แล้ว จะ ก็ มี ว่า นะ ครับ ค่ะ'
  ).split(/\s+/)
);
const URLS = /https?:\/\/\S+|www\.\S+/g;

function topWordsOf(texts: string[], limit = 12): { word: string; count: number }[] {
  if (!wordSegmenter) return [];
  const count = new Map<string, number>();
  for (const text of texts) {
    for (const s of wordSegmenter.segment(text.replace(URLS, ' '))) {
      if (!s.isWordLike) continue;
      const w = s.segment.toLocaleLowerCase();
      const cjk = NO_SPACES.test(w);
      // One Han or kana character is a particle or a pronoun far more often than a word worth listing.
      if ((cjk ? Array.from(w).length < 2 : w.length < 3) || /^\p{N}+$/u.test(w) || STOP.has(w)) continue;
      count.set(w, (count.get(w) || 0) + 1);
    }
  }
  return [...count].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([word, n]) => ({ word, count: n }));
}

/** The totals shown before the full statistics are unlocked: nothing else is computed. */
export function basicStats(all: ChatMessage[]): BasicStats {
  const msgs = all.filter((m) => m.author);
  let words = 0;
  for (const m of msgs) if (!m.attachment && !m.mediaOmitted && !m.deleted) words += wordCount(m.text);
  const first = msgs[0]?.time ?? 0;
  const last = msgs[msgs.length - 1]?.time ?? 0;
  return { messages: msgs.length, words, first, last, spanDays: msgs.length ? Math.floor(last / DAY) - Math.floor(first / DAY) + 1 : 0 };
}

export function computeStats(all: ChatMessage[]): ChatStats {
  const msgs = all.filter((m) => m.author);
  const byAuthor = new Map<string, AuthorStats & { replies: number[] }>();
  const byHour = new Array(24).fill(0);
  const byWeekday = new Array(7).fill(0);
  const perDay = new Map<number, number>();
  const emojiCount = new Map<string, number>();
  let words = 0;
  let media = 0;
  let deleted = 0;
  let prev: ChatMessage | null = null;

  for (const m of msgs) {
    const name = m.author!;
    let a = byAuthor.get(name);
    if (!a) {
      a = { name, messages: 0, words: 0, media: 0, emojis: 0, starts: 0, replyMs: null, replies: [] };
      byAuthor.set(name, a);
    }
    a.messages++;
    if (m.deleted) deleted++;
    if (m.attachment || m.mediaOmitted) {
      a.media++;
      media++;
    } else if (!m.deleted) {
      const w = wordCount(m.text);
      a.words += w;
      words += w;
      for (const e of emojisIn(m.text)) {
        a.emojis++;
        emojiCount.set(e, (emojiCount.get(e) || 0) + 1);
      }
    }
    const d = new Date(m.time);
    byHour[d.getUTCHours()]++;
    byWeekday[(d.getUTCDay() + 6) % 7]++;
    const day = Math.floor(m.time / DAY);
    perDay.set(day, (perDay.get(day) || 0) + 1);

    if (!prev || m.time - prev.time > NEW_CONVERSATION_GAP) a.starts++;
    else if (prev.author !== name && m.time - prev.time <= REPLY_WINDOW) a.replies.push(m.time - prev.time);
    prev = m;
  }

  const days = [...perDay.keys()].sort((x, y) => x - y);
  let longestStreak = days.length ? 1 : 0;
  for (let i = 1, run = 1; i < days.length; i++) {
    run = days[i] === days[i - 1] + 1 ? run + 1 : 1;
    longestStreak = Math.max(longestStreak, run);
  }
  let busiestDay: ChatStats['busiestDay'] = null;
  for (const [day, count] of perDay) if (!busiestDay || count > busiestDay.count) busiestDay = { day: day * DAY, count };

  const first = msgs[0]?.time ?? 0;
  const last = msgs[msgs.length - 1]?.time ?? 0;
  return {
    messages: msgs.length,
    words,
    media,
    deleted,
    first,
    last,
    spanDays: msgs.length ? Math.floor(last / DAY) - Math.floor(first / DAY) + 1 : 0,
    activeDays: days.length,
    longestStreak,
    busiestDay,
    byHour,
    byWeekday,
    topEmojis: [...emojiCount].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([emoji, count]) => ({ emoji, count })),
    topWords: topWordsOf(msgs.filter((m) => !m.attachment && !m.mediaOmitted && !m.deleted).map((m) => m.text)),
    authors: [...byAuthor.values()]
      .map(({ replies, ...a }) => ({ ...a, replyMs: median(replies) }))
      .sort((a, b) => b.messages - a.messages),
  };
}
