/**
 * Turns the file the user dropped (a .zip export with media, or a bare .txt)
 * into a parsed chat plus the media files it contains. Runs in the browser:
 * nothing is uploaded anywhere.
 */
import { listZip } from '../workers/unzip';
import { runJob } from '../workers/heavy';
import { parseChat, ParsedChat } from './parse';
import { looksLikeLine, parseLine } from '../line/parse';
import { looksLikeKakao, parseKakao } from '../kakao/parse';
import { idOfMediaFile, mediaIds, readSnapChats, readSnapNames, snapThreads, snapToChat } from '../snapchat/parse';
import { groupThreads, readMetaJson, threadMedia, threadToChat, type MetaThread } from '../meta/parse';

/** Where the conversation comes from. "meta": Instagram or Messenger, could not tell which. */
export type ChatApp = 'whatsapp' | 'instagram' | 'messenger' | 'meta' | 'line' | 'kakao' | 'snapchat';

/** A conversation offered for choice when an export holds several. */
export interface ThreadChoice {
  id: string;
  title: string;
  count: number;
  last: number;
}

export interface LoadOptions {
  /** Called when an Instagram/Messenger export holds several conversations; resolves with the chosen id. */
  pickThread?: (threads: ThreadChoice[]) => Promise<string>;
}

export interface LoadedChat extends ParsedChat {
  app: ChatApp;
  /** Media files found in the zip, by base file name. */
  media: Record<string, Uint8Array>;
  /** Chat title guessed from the Android file name ("WhatsApp Chat with Ana.txt"). */
  title: string | null;
  /** SHA-256 of the original file, hex. Printed on the proof edition. */
  sha256: string;
  sourceName: string;
  sourceSize: number;
  /** What a payment unlocks, when the original file holds several chats (Snapchat). Otherwise `sha256`. */
  unlockId?: string;
  /** Whose export it is, when the file says so: their messages go on the right. */
  me?: string | null;
}


/**
 * Why a file was refused, for anonymous analytics only (never the name, the
 * content or the size): a photo, a PDF, a zip without a chat, another binary
 * file, an empty or tiny file, a text file no reader recognised, or a file the
 * browser could not read.
 */
export type FailReason = 'ext_img' | 'ext_pdf' | 'ext_zip' | 'ext_other' | 'empty' | 'unrecognized' | 'read_error';

export class LoadError extends Error {
  constructor(
    /** What the visitor is told (a key of the tool's error strings). */
    public code: 'no-chat-file' | 'bad-zip' | 'empty' | 'not-whatsapp' | 'not-text' | 'snap-no-json' | 'snap-empty' | 'generic' | 'cancelled',
    public reason?: FailReason
  ) {
    super(code);
  }
}

const IMAGE_NAME = /\.(png|jpe?g|gif|webp|heic|heif|avif|bmp|tiff?)$/i;
/** Office files and other formats that are zips inside but never hold a chat export. */
const OTHER_ZIP_NAME = /\.(docx|xlsx|pptx|odt|ods|odp|epub|apk|ipa|jar|pages|numbers|key)$/i;

/** What the first bytes say the file is, when it is clearly not a text export. */
export function sniffBinary(name: string, b: Uint8Array): 'ext_img' | 'ext_pdf' | 'ext_other' | null {
  const at = (i: number, ...v: number[]) => v.every((x, k) => b[i + k] === x);
  const ascii = (i: number, n: number) => String.fromCharCode(...b.subarray(i, i + n));
  if (
    at(0, 0x89, 0x50, 0x4e, 0x47) || // PNG
    at(0, 0xff, 0xd8, 0xff) || // JPEG
    ascii(0, 4) === 'GIF8' ||
    (ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') ||
    (ascii(4, 4) === 'ftyp' && /^(heic|heix|hevc|mif1|msf1|avif)$/.test(ascii(8, 4))) ||
    at(0, 0x42, 0x4d) && IMAGE_NAME.test(name) // BMP
  )
    return 'ext_img';
  if (ascii(0, 5) === '%PDF-') return 'ext_pdf';
  if (IMAGE_NAME.test(name)) return 'ext_img';
  if (/\.pdf$/i.test(name)) return 'ext_pdf';
  // UTF-16 text has NUL bytes too: it is told apart by its byte-order mark.
  if (at(0, 0xff, 0xfe) || at(0, 0xfe, 0xff)) return null;
  const head = b.subarray(0, 8192);
  if (head.includes(0)) return 'ext_other'; // video, audio, archives, executables...
  return null;
}


/** Zip bomb guard: refuse archives that would inflate past this many bytes (declared sizes). */
const MAX_UNZIPPED = 2 * 1024 * 1024 * 1024;

/**
 * Inflates only the entries `want` accepts, and gives up when the total gets
 * absurd. The inflating runs in the Web Worker when there is one: the zip is
 * moved there and back, so use the `bytes` returned, not the ones given.
 */
async function safeUnzip(
  bytes: Uint8Array,
  want: (name: string) => boolean = () => true
): Promise<{ entries: Record<string, Uint8Array>; bytes: Uint8Array }> {
  const names: string[] = [];
  let total = 0;
  for (const f of listZip(bytes)) {
    if (!want(f.name)) continue;
    total += f.size;
    if (total > MAX_UNZIPPED) throw new Error('zip too large once inflated');
    names.push(f.name);
  }
  if (names.length === 0) return { entries: {}, bytes };
  // Only a buffer the array covers whole can be moved to the worker.
  const whole = bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength ? bytes : bytes.slice();
  return runJob('unzip', { bytes: whole, names }, { transfer: [whole.buffer as ArrayBuffer] });
}

const baseName = (path: string) => path.split('/').pop() || path;

/** "WhatsApp Chat with Ana.txt" / "Chat de WhatsApp con Ana.txt" / "Conversa do WhatsApp com Ana.txt" -> "Ana" */
export function titleFromFileName(name: string): string | null {
  const stem = baseName(name).replace(/\.(txt|csv|zip)$/i, '');
  if (stem === '_chat') return null;
  const m =
    /whatsapp\s+(?:chat\s+)?(?:with|con|com|avec|mit|met)\s+(.+)$/i.exec(stem) || // Android: "WhatsApp Chat with Ana"
    /whatsapp\s+chat\s*[-–]\s*(.+)$/i.exec(stem); // iPhone: "WhatsApp Chat - Ana"
  if (m) return m[1].trim();
  return null;
}

/** "[LINE] Chat history with Ana.txt" / "[LINE]Ana とのトーク履歴.txt" -> the part after the tag. */
function lineTitleFromFileName(name: string): string | null {
  const stem = baseName(name).replace(/\.(txt|csv|zip)$/i, '');
  const m = /^\[LINE\]\s*(.+)$/i.exec(stem);
  return m ? m[1].trim() : null;
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', bytes as BufferSource);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Exports are UTF-8, sometimes with a BOM (dropped by the decoder). A UTF-16
 * file (some Windows editors) is told by its BOM. Japanese files re-saved on
 * an old Windows PC can be Shift_JIS: when the bytes are not valid UTF-8 and
 * decode cleanly as Shift_JIS, that reading wins. All with the browser's own
 * TextDecoder, no library.
 */
export function decodeText(bytes: Uint8Array): string {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {}
  const loose = new TextDecoder('utf-8').decode(bytes);
  const broken = (loose.match(/\uFFFD/g) || []).length;
  // A stray bad byte in a UTF-8 file is not a reason to read the whole file as Shift_JIS.
  if (broken >= 3 || broken > loose.length / 200) {
    try {
      return new TextDecoder('shift_jis', { fatal: true }).decode(bytes);
    } catch {}
  }
  return loose;
}

async function loadWhatsAppFile(file: { name: string; bytes: Uint8Array }): Promise<LoadedChat> {
  const { name } = file;
  let bytes = file.bytes;
  const isZip = bytes[0] === 0x50 && bytes[1] === 0x4b; // "PK"
  let text: string;
  let title: string | null = titleFromFileName(name);
  const media: Record<string, Uint8Array> = {};

  if (isZip) {
    let entries: Record<string, Uint8Array>;
    try {
      ({ entries, bytes } = await safeUnzip(bytes));
    } catch {
      throw new LoadError('bad-zip', 'ext_zip');
    }
    const names = Object.keys(entries).filter((n) => !n.startsWith('__MACOSX/') && !n.endsWith('/'));
    const chatName =
      names.find((n) => baseName(n) === '_chat.txt') || names.find((n) => /\.(txt|csv)$/i.test(n));
    if (!chatName) throw OTHER_ZIP_NAME.test(name) ? new LoadError('not-text', 'ext_other') : new LoadError('no-chat-file', 'ext_zip');
    text = decodeText(entries[chatName]);
    title = title || titleFromFileName(chatName);
    for (const n of names) if (n !== chatName) media[baseName(n)] = entries[n];
  } else {
    const binary = sniffBinary(name, bytes);
    if (binary) throw new LoadError('not-text', binary);
    text = decodeText(bytes);
    if (/^\s*$/.test(text)) throw new LoadError('empty', 'empty');
  }

  let parsed: ParsedChat;
  let app: ChatApp = 'whatsapp';
  try {
    if (looksLikeLine(text)) {
      const line = parseLine(text);
      parsed = line;
      app = 'line';
      title = line.title || title;
    } else if (looksLikeKakao(text)) {
      const k = parseKakao(text);
      parsed = k;
      app = 'kakao';
      title = k.title || title;
    } else parsed = parseChat(text);
  } catch (e: any) {
    if (e?.code === 'empty') throw new LoadError('empty', 'empty');
    // A few characters ("ok", a copied line) are too short to be an export, whatever they say.
    throw new LoadError('not-whatsapp', text.replace(/\s/g, '').length < 20 ? 'empty' : 'unrecognized');
  }
  if (app === 'line' && !title) title = lineTitleFromFileName(name);

  return {
    ...parsed,
    app,
    media,
    title,
    sha256: await sha256Hex(bytes),
    sourceName: name,
    sourceSize: bytes.length,
  };
}

const isZipBytes = (b: Uint8Array) => b[0] === 0x50 && b[1] === 0x4b;
const isJson = (n: string) => /\.json$/i.test(n);
const usable = (n: string) => !n.startsWith('__MACOSX/') && !n.endsWith('/');

type Source = { name: string; bytes: Uint8Array };

/**
 * Instagram / Messenger: finds the conversations among the JSON files, lets
 * the user pick one when there are several, then gathers that one's media.
 * In a zip only the JSON files are inflated first, and only the chosen
 * conversation's media afterwards, so a big export stays manageable.
 */
async function loadMeta(json: Source[], mediaFor: (uris: string[]) => Promise<Record<string, Uint8Array>>, opts: LoadOptions): Promise<LoadedChat | null> {
  const found: { path: string; data: any; bytes: Uint8Array }[] = [];
  for (const f of json) {
    const data = readMetaJson(decodeText(f.bytes));
    if (data) found.push({ path: f.name, data, bytes: f.bytes });
  }
  if (found.length === 0) return null;
  const threads = groupThreads(found);
  if (threads.length === 0) throw new LoadError('empty', 'empty');
  let thread: MetaThread = threads[0];
  if (threads.length > 1) {
    if (!opts.pickThread) throw new LoadError('cancelled');
    const id = await opts.pickThread(threads.map(({ id, title, count, last }) => ({ id, title, count, last })));
    thread = threads.find((t) => t.id === id) || threads[0];
  }
  const parsed = threadToChat(thread);
  if (parsed.messages.length === 0) throw new LoadError('empty', 'empty');
  const parts = thread.files.map((p) => found.find((f) => f.path === p)!.bytes);
  const all = new Uint8Array(parts.reduce((n, b) => n + b.length, 0));
  parts.reduce((at, b) => (all.set(b, at), at + b.length), 0);
  const files = thread.files.map(baseName);
  return {
    ...parsed,
    app: thread.app || 'meta',
    media: await mediaFor(threadMedia(thread)),
    title: thread.title,
    // The fingerprint covers this conversation's own file(s), not the whole export.
    sha256: await sha256Hex(all),
    sourceName: files.length > 1 ? `${files[0]} (+${files.length - 1})` : files[0],
    sourceSize: all.length,
  };
}

/**
 * Snapchat: every saved conversation is in one chat_history.json, so the
 * fingerprint covers that whole file while a payment covers the chosen
 * conversation. `mediaNames` lists the export's files; `mediaFor` inflates some.
 */
async function loadSnapchat(
  json: Source[],
  mediaNames: string[],
  mediaFor: (paths: string[]) => Promise<Record<string, Uint8Array>>,
  opts: LoadOptions
): Promise<LoadedChat | null> {
  let chats: Record<string, any[]> | null = null;
  let source: Source | null = null;
  for (const f of json) {
    chats = readSnapChats(f.name, decodeText(f.bytes));
    if (chats) {
      source = f;
      break;
    }
  }
  if (!chats || !source) return null;
  const friends = json.find((f) => /^friends\.json$/i.test(baseName(f.name)));
  const names = readSnapNames(friends ? decodeText(friends.bytes) : '');
  const threads = snapThreads(chats, names);
  if (threads.length === 0) throw new LoadError('snap-empty', 'empty');
  let thread = threads[0];
  if (threads.length > 1) {
    if (!opts.pickThread) throw new LoadError('cancelled');
    const id = await opts.pickThread(threads.map(({ id, title, count, last }) => ({ id, title, count, last })));
    thread = threads.find((t) => t.id === id) || threads[0];
  }
  const wanted = new Set(thread.raw.flatMap(mediaIds));
  const paths = new Map<string, string>();
  for (const n of mediaNames) {
    const id = idOfMediaFile(n);
    if (id && wanted.has(id) && !paths.has(id)) paths.set(id, n);
  }
  const parsed = snapToChat(thread, names, (id) => (paths.has(id) ? baseName(paths.get(id)!) : undefined));
  if (parsed.messages.length === 0) throw new LoadError('snap-empty', 'empty');
  const sha256 = await sha256Hex(source.bytes);
  return {
    ...parsed,
    app: 'snapchat',
    media: paths.size ? await mediaFor([...paths.values()]) : {},
    title: thread.title,
    sha256,
    unlockId: await sha256Hex(new TextEncoder().encode(`${sha256}:${thread.id}`)),
    sourceName: baseName(source.name),
    sourceSize: source.bytes.length,
  };
}

/** A Snapchat export, in one zip or in the several parts Snapchat cuts large ones into. */
async function loadSnapchatZips(files: Source[], opts: LoadOptions): Promise<LoadedChat | null> {
  const zips = files.map((f) => f.bytes);
  const names: string[][] = [];
  try {
    for (const z of zips) names.push(listZip(z).map((e) => e.name).filter(usable));
  } catch {
    return null;
  }
  const main = names.findIndex((list) => list.some((n) => /(^|\/)chat_history\.json$/i.test(n)));
  if (main < 0) {
    // A My Data export without the JSON files, or without the chat history: the WhatsApp steps would mislead.
    const isSnap = names.flat().some((n) => /(^|\/)(html\/(chat|snap)_history[^/]*\.html|json\/(snap|memories)_history\.json)$/i.test(n));
    if (isSnap) throw new LoadError('snap-no-json', 'ext_zip');
    return null;
  }
  let json: Record<string, Uint8Array>;
  try {
    ({ entries: json, bytes: zips[main] } = await safeUnzip(zips[main], (n) => /(^|\/)(chat_history|friends)\.json$/i.test(n)));
  } catch {
    throw new LoadError('bad-zip', 'ext_zip');
  }
  // The caller may still need these files: a zip moved to the worker comes back as a new array.
  const keep = () => files.forEach((f, i) => (f.bytes = zips[i]));
  keep();
  return loadSnapchat(
    Object.entries(json).map(([name, bytes]) => ({ name, bytes })),
    names.flat(),
    async (paths) => {
      const wanted = new Set(paths);
      const media: Record<string, Uint8Array> = {};
      for (let i = 0; i < zips.length; i++) {
        if (!names[i].some((n) => wanted.has(n))) continue;
        let entries: Record<string, Uint8Array>;
        ({ entries, bytes: zips[i] } = await safeUnzip(zips[i], (n) => wanted.has(n)));
        for (const [n, b] of Object.entries(entries)) media[baseName(n)] = b;
      }
      keep();
      return media;
    },
    opts
  );
}

const matchesUri = (path: string, uris: string[]) => uris.some((u) => path.endsWith(u) || u.endsWith('/' + path) || u === path);

async function loadZip(file: Source, opts: LoadOptions): Promise<LoadedChat> {
  let json: Record<string, Uint8Array>;
  let zip = file.bytes;
  try {
    ({ entries: json, bytes: zip } = await safeUnzip(zip, (n) => usable(n) && isJson(n)));
  } catch {
    throw new LoadError('bad-zip', 'ext_zip');
  }
  const meta = await loadMeta(
    Object.entries(json).map(([name, bytes]) => ({ name, bytes })),
    async (uris) => {
      let wanted: Record<string, Uint8Array>;
      ({ entries: wanted, bytes: zip } = await safeUnzip(zip, (n) => usable(n) && matchesUri(n, uris)));
      const media: Record<string, Uint8Array> = {};
      for (const [n, b] of Object.entries(wanted)) media[baseName(n)] = b;
      return media;
    },
    opts
  );
  return meta || loadWhatsAppFile({ name: file.name, bytes: zip });
}

/** One file: a WhatsApp .zip or .txt, an Instagram/Messenger export .zip, or one of its message_1.json files. */
export async function loadChatFile(file: Source, opts: LoadOptions = {}): Promise<LoadedChat> {
  if (isZipBytes(file.bytes)) {
    const own = { ...file };
    return (await loadSnapchatZips([own], opts)) || loadZip(own, opts);
  }
  if (isJson(file.name)) {
    const snap = await loadSnapchat([file], [], async () => ({}), opts);
    if (snap) return snap;
    const meta = await loadMeta([file], async () => ({}), opts);
    if (!meta) throw new LoadError('not-whatsapp', 'unrecognized');
    return meta;
  }
  return loadWhatsAppFile(file);
}

/**
 * Several files at once: Android often shares the chat .txt and each photo as
 * separate files instead of a .zip; an Instagram/Messenger thread may come as
 * its message_*.json files next to its photos. The chat file is found among
 * them and the other files become its media. The fingerprint covers the chat
 * file itself.
 */
export async function loadChatFiles(files: Source[], opts: LoadOptions = {}): Promise<LoadedChat> {
  if (files.length === 1) return loadChatFile(files[0], opts);
  const zips = files.filter((f) => isZipBytes(f.bytes));
  if (zips.length > 1) {
    const snap = await loadSnapchatZips(zips, opts);
    if (snap) return snap;
  }
  const zip = zips[0];
  if (zip) {
    const loaded = await loadChatFile(zip, opts);
    for (const f of files) if (f !== zip) loaded.media[baseName(f.name)] ||= f.bytes;
    return loaded;
  }
  const json = files.filter((f) => isJson(f.name));
  if (json.length) {
    const others = files.filter((f) => !isJson(f.name));
    const snap = await loadSnapchat(
      json,
      others.map((f) => f.name),
      async (paths) => Object.fromEntries(others.filter((f) => paths.includes(f.name)).map((f) => [baseName(f.name), f.bytes])),
      opts
    );
    if (snap) return snap;
    const meta = await loadMeta(
      json,
      async (uris) => {
        const names = new Set(uris.map(baseName));
        const media: Record<string, Uint8Array> = {};
        for (const f of others) if (names.has(baseName(f.name))) media[baseName(f.name)] = f.bytes;
        return media;
      },
      opts
    );
    if (meta) return meta;
  }
  const chat =
    files.find((f) => /^_chat\.txt$/i.test(baseName(f.name))) ||
    files.find((f) => /whatsapp/i.test(f.name) && /\.txt$/i.test(f.name)) ||
    files.find((f) => /\.(txt|csv)$/i.test(f.name));
  if (!chat) {
    // Only photos or PDFs: screenshots of the chat, not its export.
    const kinds = new Set(files.map((f) => sniffBinary(f.name, f.bytes)));
    if (kinds.size === 1 && !kinds.has(null)) throw new LoadError('not-text', [...kinds][0]!);
    throw new LoadError('no-chat-file', 'ext_other');
  }
  const loaded = await loadWhatsAppFile(chat);
  for (const f of files) if (f !== chat) loaded.media[baseName(f.name)] = f.bytes;
  return loaded;
}
