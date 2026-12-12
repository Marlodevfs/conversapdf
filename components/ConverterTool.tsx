'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Eye, FileText, Loader2, Lock, Paperclip, ShieldCheck, Upload } from 'lucide-react';
import type { Locale } from '@/config/site';
import { hasFeature, siteConfig } from '@/config/site';
import { ui, type UiStrings } from '@/lib/i18n/ui';
import { intlLocale } from '@/lib/i18n/pdf';
import type { LoadedChat } from '@/lib/whatsapp/load';
import type { Edition, PdfImage } from '@/lib/pdf/ChatDocument';
import { useThreadPicker } from './ThreadPicker';
import { buyEdition, usePaymentsEnabled, verifyPurchase } from '@/lib/pay-client';
import { countPhotos, preparePhotos } from '@/lib/images';
import { freeStrings, screenStrings } from '@/lib/screens/i18n';
import { formatPrice } from '@/lib/pricing';
import { buy, trust } from '@/lib/i18n/trust';
import { clearPending, loadPending, savePending } from '@/lib/pending-store';
import BuyDialog, { type Tier } from './BuyDialog';
import ImportHelp from './ImportHelp';
import { dateCheck } from '@/lib/i18n/dates';
import { trackEvent } from '@/lib/track';
import ScreenshotTool from './ScreenshotTool';
import TrustStrip from './TrustStrip';

const isImage = (f: File) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name);

type Phase = 'idle' | 'loading' | 'ready' | 'working' | 'done';
type ErrorCode = keyof UiStrings['tool']['errors'];

const EDITIONS: Edition[] = ['text', 'photos', 'proof'];
/** The file is not a chat export: show how to export one instead of a bare error. */
const IMPORT_ERRORS: ErrorCode[] = ['no-chat-file', 'not-whatsapp', 'bad-zip', 'empty'];
const RANK: Record<Edition, number> = { text: 0, photos: 1, proof: 2 };
const MAX_BYTES = 1024 * 1024 * 1024;
/** Phones have far less memory: past this, the tab would crash without a word. */
const MAX_BYTES_MOBILE = 400 * 1024 * 1024;
const isMobile = () => typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);

/**
 * Purchases are remembered on this device per conversation (by the export's
 * SHA-256), so a reload or a second visit does not ask to pay twice. The
 * stored checkout id is checked again with the server before unlocking.
 */
const UNLOCKS = 'cpdf-unlocks';
const PENDING = 'cpdf-pending-checkout';
function readUnlocks(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(UNLOCKS) || '{}');
  } catch {
    return {};
  }
}
function rememberUnlock(sha: string, checkoutId: string) {
  try {
    localStorage.setItem(UNLOCKS, JSON.stringify({ ...readUnlocks(), [sha]: checkoutId }));
  } catch {}
}

function slug(s: string) {
  return (
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase()
      .slice(0, 40) || 'conversation'
  );
}

async function buildPdf(opts: {
  chat: LoadedChat;
  locale: Locale;
  edition: Edition;
  me: string | null;
  from: string;
  to: string;
  preview: boolean;
  images: Record<string, PdfImage>;
}): Promise<Blob> {
  const [{ pdf }, { ChatDocument }, { registerPdfFonts, fontStackFor, hanHintFor }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('@/lib/pdf/ChatDocument'),
    import('@/lib/pdf/fonts'),
  ]);
  registerPdfFonts();
  const { chat } = opts;
  const messages = chat.messages.filter((m) => {
    const d = dayKey(m.time);
    return d >= opts.from && d <= opts.to;
  });
  // Alphabets beyond Latin/Cyrillic/Greek (Arabic, Thai, CJK) load their own font, only when present.
  const fonts = fontStackFor(
    (function* () {
      yield chat.title ?? '';
      yield* chat.authors;
      for (const m of messages) {
        yield m.text;
        if (m.author) yield m.author;
      }
    })(),
    { han: hanHintFor(opts.locale) }
  );
  const doc = (
    <ChatDocument
      fonts={fonts}
      locale={opts.locale}
      edition={opts.edition}
      title={chat.title}
      authors={chat.authors}
      messages={messages}
      me={opts.me}
      images={opts.images}
      sha256={chat.sha256}
      sourceName={chat.sourceName}
      app={chat.app}
      sourceSize={chat.sourceSize}
      generatedAt={Date.now()}
      hasSeconds={chat.hasSeconds}
      preview={opts.preview}
    />
  );
  return pdf(doc).toBlob();
}

export default function ConverterTool({ locale, preloaded }: { locale: Locale; preloaded?: LoadedChat }) {
  const t = ui(locale);
  const f = freeStrings(locale);
  const b = buy[locale];
  const paymentsOn = usePaymentsEnabled();
  const [shots, setShots] = useState<File[] | null>(null);
  const [phase, setPhase] = useState<Phase>(preloaded ? 'ready' : 'idle');
  const [error, setError] = useState<ErrorCode | null>(null);
  const [chat, setChat] = useState<LoadedChat | null>(preloaded ?? null);
  const [me, setMe] = useState<string>('');
  const [from, setFrom] = useState(preloaded ? dayKey(preloaded.messages[0].time) : '');
  const [to, setTo] = useState(preloaded ? dayKey(preloaded.messages[preloaded.messages.length - 1].time) : '');
  const [status, setStatus] = useState('');
  const [dragging, setDragging] = useState(false);
  const [unlocked, setUnlocked] = useState<Edition | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const photoCache = useRef<Record<string, PdfImage> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [paidNotice, setPaidNotice] = useState(false);
  /** Edition whose purchase dialog is open. */
  const [dialogFor, setDialogFor] = useState<Edition | null>(null);
  /** Edition to build as soon as a chat restored after a payment reload is unlocked. */
  const [autoBuild, setAutoBuild] = useState<Edition | null>(null);
  const [restored, setRestored] = useState(false);
  const { pickThread, picker } = useThreadPicker(locale);

  // Back from a payment page (checkout_id in the URL): the chat in memory was
  // lost, so keep the id and unlock as soon as the chat is selected again.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('checkout_id');
    if (id && /^[A-Za-z0-9_-]{8,80}$/.test(id)) {
      try {
        sessionStorage.setItem(PENDING, id);
      } catch {}
      params.delete('checkout_id');
      const q = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (q ? `?${q}` : '') + window.location.hash);
    }
    let pending = false;
    try {
      pending = Boolean(sessionStorage.getItem(PENDING));
    } catch {}
    if (!pending) {
      // Nothing is being paid: drop whatever an abandoned checkout may have left on this device.
      clearPending();
      return;
    }
    setPaidNotice(true);
    // The payment page reloaded the tab: bring back the chat saved before the checkout opened.
    loadPending().then(async (saved) => {
      if (!saved) return;
      await clearPending();
      if (saved.kind === 'shots') {
        if (hasFeature(locale, 'screens')) setShots(saved.files); // the screenshot tool restores its own purchase
        trackEvent('checkout_restored', 'screenshots');
        return;
      }
      setChat(saved.chat);
      setMe(saved.me);
      setFrom(saved.from);
      setTo(saved.to);
      setPhase('ready');
      setRestored(true);
      trackEvent('checkout_restored', 'chat');
      const edition = await restoreUnlockRef.current(saved.chat);
      if (edition) setAutoBuild(edition);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const restoreUnlock = useCallback(async (loaded: LoadedChat): Promise<Edition | null> => {
    let pending: string | null = null;
    try {
      pending = sessionStorage.getItem(PENDING);
    } catch {}
    const id = pending || readUnlocks()[loaded.sha256];
    if (!id) return null;
    const edition = await verifyPurchase(id, loaded.sha256).catch(() => null);
    if (!edition) return null;
    setUnlocked((u) => (u && RANK[u] >= RANK[edition] ? u : edition));
    rememberUnlock(loaded.sha256, id);
    if (pending) {
      try {
        sessionStorage.removeItem(PENDING);
      } catch {}
      setPaidNotice(false);
    }
    return edition;
  }, []);
  const restoreUnlockRef = useRef(restoreUnlock);

  const dateFmt = useMemo(
    () => new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'medium' }),
    [locale]
  );
  const longDateFmt = useMemo(
    () => new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'long' }),
    [locale]
  );

  // The export did not settle day/month order: let the visitor flip the guess.
  const swapDates = useCallback(async () => {
    if (!chat) return;
    const { swapDayMonth } = await import('@/lib/whatsapp/parse');
    const swapped = swapDayMonth(chat);
    let lo = Infinity;
    let hi = -Infinity;
    for (const m of swapped.messages) {
      if (m.time < lo) lo = m.time;
      if (m.time > hi) hi = m.time;
    }
    setChat(swapped);
    setFrom(dayKey(lo));
    setTo(dayKey(hi));
    trackEvent('dates_swapped');
  }, [chat]);

  const reset = () => {
    setPhase('idle');
    setChat(null);
    setShots(null);
    setError(null);
    setUnlocked(null);
    setDownloadUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return null;
    });
    photoCache.current = null;
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleFiles = useCallback(async (list: FileList | File[]) => {
    const files = Array.from(list);
    if (files.length === 0) return;
    setError(null);
    // Only images: screenshots of a chat, not an export. Hand them to the screenshot tool.
    if (files.every(isImage) && hasFeature(locale, 'screens')) {
      setShots(files); // ScreenshotTool counts these itself
      return;
    }
    trackEvent('file_added', files.every(isImage) ? 'screenshots' : 'chat');
    // Images but no screenshot tool in this language: say what is accepted instead of "no chat in the .zip".
    if (files.every(isImage)) return setError('not-whatsapp');
    if (files.reduce((sum, f) => sum + f.size, 0) > (isMobile() ? MAX_BYTES_MOBILE : MAX_BYTES)) return setError('too-big');
    setPhase('loading');
    try {
      const { loadChatFiles } = await import('@/lib/whatsapp/load');
      const loaded = await loadChatFiles(
        await Promise.all(files.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) }))),
        { pickThread }
      );
      setChat(loaded);
      setMe('');
      setFrom(dayKey(loaded.messages[0].time));
      setTo(dayKey(loaded.messages[loaded.messages.length - 1].time));
      setUnlocked(null);
      setDownloadUrl(null);
      photoCache.current = null;
      setPhase('ready');
      trackEvent('chat_loaded', loaded.app);
      if (loaded.messages.filter((m) => m.author).length > siteConfig.free.messages) trackEvent('limit_reached', 'messages');
      if (paymentsOn) restoreUnlock(loaded);
    } catch (e: any) {
      if (e?.code !== 'cancelled') {
        setError((e?.code as ErrorCode) || 'generic');
        trackEvent('load_failed', e?.code || 'generic');
      }
      setPhase('idle');
      if (inputRef.current) inputRef.current.value = '';
    }
  }, [restoreUnlock, pickThread, paymentsOn]);

  const photos = async (edition: Edition): Promise<Record<string, PdfImage>> => {
    if (!chat || edition === 'text') return {};
    if (photoCache.current) return photoCache.current;
    const wanted = chat.messages.map((m) => m.attachment).filter(Boolean) as string[];
    photoCache.current = await preparePhotos(chat.media, wanted, (d, total) => setStatus(t.tool.preparingPhotos(d, total)));
    return photoCache.current;
  };

  const preview = async () => {
    if (!chat) return;
    // Open the tab now (inside the click) so pop-up blockers allow it.
    const win = window.open('', '_blank');
    trackEvent('preview_opened', 'chat');
    setPhase('working');
    setStatus(t.tool.previewing);
    try {
      // The preview draws at most 6 messages: only prepare their photos.
      const shown = chat.messages.filter((m) => {
        const d = dayKey(m.time);
        return d >= from && d <= to;
      }).slice(0, 6);
      const wanted = shown.map((m) => m.attachment).filter(Boolean) as string[];
      const images = photoCache.current ?? (await preparePhotos(chat.media, wanted));
      setStatus(t.tool.previewing);
      const blob = await buildPdf({ chat, locale, edition: 'photos', me: me || null, from, to, preview: true, images });
      const url = URL.createObjectURL(blob);
      if (win) win.location.href = url;
      else window.location.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 5 * 60 * 1000); // the tab has loaded it by then
      setPhase('ready');
    } catch {
      win?.close();
      setError('generic');
      setPhase('ready');
    }
  };

  const download = (blob: Blob, edition: Edition) => {
    const url = URL.createObjectURL(blob);
    setDownloadUrl((old) => {
      if (old) URL.revokeObjectURL(old); // free the previous PDF
      return url;
    });
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug(chat?.title || chat?.authors.join('-') || 'conversation')}-${edition}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const purchase = async (edition: Edition) => {
    if (!chat) return;
    setError(null);
    try {
      let granted = unlocked && RANK[unlocked] >= RANK[edition] ? unlocked : null;
      const freeDownload = !granted && isFree && edition !== 'proof';
      if (freeDownload) granted = edition;
      if (!granted) {
        // A payment already made for this chat (e.g. confirmed late by Polar) must never be charged twice.
        const known = readUnlocks()[chat.sha256];
        const previous = known ? await verifyPurchase(known, chat.sha256).catch(() => null) : null;
        if (previous) {
          setUnlocked((u) => (u && RANK[u] >= RANK[previous] ? u : previous));
          if (RANK[previous] >= RANK[edition]) granted = previous;
        }
      }
      if (!granted) {
        // Kept on this device while paying, in case the payment page reloads the tab (see lib/pending-store).
        await savePending({ kind: 'chat', chat, me, from, to });
        let txn: string | null;
        try {
          txn = await buyEdition(edition, locale, chat.sha256);
        } finally {
          await clearPending();
        }
        if (!txn) return; // checkout closed
        // Kept before the check: if Polar confirms late, reloading this chat unlocks it without paying again.
        rememberUnlock(chat.sha256, txn);
        setPhase('working');
        setStatus(t.tool.generating);
        granted = await verifyPurchase(txn, chat.sha256);
        if (!granted) {
          trackEvent('export_blocked', 'payment');
          setError('payment');
          setPhase('ready');
          return;
        }
        setUnlocked(granted);
      }
      setPhase('working');
      const images = await photos(granted);
      setStatus(t.tool.generating);
      const blob = await buildPdf({ chat, locale, edition: granted, me: me || null, from, to, preview: false, images });
      download(blob, granted);
      trackEvent('pdf_generated', `${granted}-${freeDownload ? 'free' : 'paid'}`);
      setPhase('done');
    } catch {
      trackEvent('export_blocked', 'error');
      setError('generic');
      setPhase('ready');
    }
  };

  // A chat restored after the payment page reloaded the tab: build the PDF as soon as the purchase is confirmed.
  useEffect(() => {
    if (!autoBuild || !chat || !unlocked || RANK[unlocked] < RANK[autoBuild]) return;
    setAutoBuild(null);
    purchase(autoBuild);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoBuild, unlocked, chat]);

  const attachments = chat ? (chat.messages.map((m) => m.attachment).filter(Boolean) as string[]) : [];
  const photoCount = chat ? countPhotos(chat.media, attachments) : 0;
  // LINE and KakaoTalk exports are text only: no photos to add, so the "with photos" edition would equal the text one.
  const textOnly = chat?.app === 'line' || chat?.app === 'kakao';
  // An export without photos would make the photo edition a copy of the text one: never sell it (unless already bought).
  const noPhotos = chat != null && !textOnly && photoCount === 0 && unlocked !== 'photos';
  const editions = textOnly || noPhotos ? EDITIONS.filter((e) => e !== 'photos') : EDITIONS;
  const messageCount = chat ? chat.messages.filter((m) => m.author).length : 0;
  /** Short chats: text and photos PDFs are free, no checkout. */
  const isFree = chat != null && messageCount <= siteConfig.free.messages;
  const freePlan = (e: Edition) => isFree && e !== 'proof';
  /** One edition gets the badge and the only filled button. A free chat is never pushed to a paid one. */
  const featured: Edition = editions.includes('photos') ? 'photos' : isFree ? 'text' : 'proof';
  const inRange = chat
    ? chat.messages.filter((m) => {
        const d = dayKey(m.time);
        return d >= from && d <= to;
      })
    : [];
  /** The first messages of the PDF, drawn in the page: what the visitor is about to buy, without opening anything. */
  const teaser = inRange.slice(0, 4);
  const hiddenCount = inRange.filter((m) => m.author).length - teaser.filter((m) => m.author).length;
  /** The three editions side by side in the purchase dialog; one that makes no sense for this file says why. */
  const tiers: Tier[] = EDITIONS.map((e) => {
    const own = (unlocked != null && RANK[unlocked] >= RANK[e]) || freePlan(e);
    return {
      edition: e,
      name: t.plans[e].name,
      price: freePlan(e) ? f.free : formatPrice(locale, e),
      features: t.plans[e].features,
      disabled: e === 'photos' && (textOnly || noPhotos) ? b.photosNone : undefined,
      cta: own ? (freePlan(e) ? f.download : t.tool.buy) : undefined,
    };
  });
  const timeFmt = new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'short', timeStyle: 'short' });

  if (shots) {
    return (
      <div id="tool" className="scroll-mt-24">
        <p role="status" className="mb-3 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {screenStrings(locale).switched}
        </p>
        <ScreenshotTool locale={locale} initialFiles={shots} onReset={reset} />
      </div>
    );
  }

  return (
    <div id="tool" className="scroll-mt-24 rounded-[20px] border border-sand bg-surface p-4 shadow-[0_24px_60px_-28px_rgba(37,84,232,.35)] sm:p-6">
      {paidNotice && !chat && (
        <p role="status" className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {t.tool.paidReload}
        </p>
      )}
      {restored && chat && (
        <p role="status" className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {b.restored}
        </p>
      )}
      {error && IMPORT_ERRORS.includes(error) ? (
        <ImportHelp locale={locale} />
      ) : (
        error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
            {t.tool.errors[error]}
          </p>
        )
      )}

      <BuyDialog
        locale={locale}
        tiers={tiers}
        initial={dialogFor}
        onClose={() => setDialogFor(null)}
        onConfirm={(e) => {
          setDialogFor(null);
          purchase(e);
        }}
      />

      {picker}

      {(phase === 'idle' || phase === 'loading') && !picker && (
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[14px] border-2 border-dashed px-6 py-9 text-center sm:py-14 transition-colors focus-within:border-leaf ${
            dragging ? 'border-leaf bg-leaf-light' : 'border-sand bg-paper/50 hover:border-leaf'
          }`}
        >
          {phase === 'loading' ? (
            <>
              <Loader2 className="mb-3 h-8 w-8 animate-spin text-leaf" aria-hidden />
              <span className="font-medium">{t.tool.loading}</span>
            </>
          ) : (
            <>
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-leaf-light"><Upload className="h-6 w-6 text-leaf" aria-hidden /></span>
              <span className="text-xl font-bold tracking-tight">
                <span className="hidden sm:inline">{t.tool.drop}</span>
                <span className="sm:hidden">{t.tool.dropMobile}</span>
              </span>
              <span className="mt-1 text-sm text-ink/80">{t.tool.dropHint}</span>
              <span className="mt-6 rounded-full bg-leaf px-6 py-3 font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark">{t.tool.choose}</span>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept=".zip,.txt,.csv,.json,application/zip,text/plain,text/csv,application/json,image/*,audio/*,video/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.length) handleFiles(e.target.files);
            }}
          />
        </label>
      )}

      {chat && phase !== 'idle' && phase !== 'loading' && (
        <div>
          <div className="mb-5 flex items-center gap-2 text-leaf">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
            <p className="text-lg font-semibold text-ink">{t.tool.summary}</p>
          </div>
          <dl className="mb-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div className="rounded-[10px] bg-paper p-3">
              <dt className="text-ink/80">{t.tool.participants}</dt>
              <dd className="font-semibold">{chat.authors.length}</dd>
            </div>
            <div className="rounded-[10px] bg-paper p-3">
              <dt className="text-ink/80">{t.tool.messages}</dt>
              <dd className="font-semibold">{messageCount.toLocaleString(intlLocale[locale])}</dd>
            </div>
            {!textOnly && (
              <div className="rounded-[10px] bg-paper p-3">
                <dt className="text-ink/80">{t.tool.photos}</dt>
                <dd className="font-semibold">{photoCount}</dd>
              </div>
            )}
            <div className="rounded-[10px] bg-paper p-3">
              <dt className="text-ink/80">{t.tool.period}</dt>
              <dd className="font-semibold">
                {dateFmt.format(chat.messages[0].time)} – {dateFmt.format(chat.messages[chat.messages.length - 1].time)}
              </dd>
            </div>
          </dl>

          {chat.dateOrderGuessed && (
            <div className="mb-6 flex flex-col gap-3 rounded-[10px] border border-amber-300 bg-amber-50 p-4 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
              <p>{dateCheck[locale].note(longDateFmt.format(chat.messages[0].time))}</p>
              <button
                type="button"
                onClick={swapDates}
                className="shrink-0 rounded-[10px] border border-ink/20 bg-white px-3 py-2 font-semibold hover:bg-paper"
              >
                {dateCheck[locale].swap}
              </button>
            </div>
          )}

          {/* The free preview is the first step after loading: it is what convinces people to buy. */}
          {isFree && (
            <p className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">{f.freeNote(siteConfig.free.messages)}</p>
          )}

          {!unlocked && !isFree && (
            <>
              <p className="mb-3 rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
                {trust[locale].over(messageCount.toLocaleString(intlLocale[locale]), siteConfig.free.messages, formatPrice(locale, 'text'))}
              </p>
              {teaser.length > 0 && (
                <div className="mb-3 rounded-xl border border-sand bg-paper/60 p-4" aria-label={b.previewTitle}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/70">{b.previewTitle}</p>
                  <div className="relative flex max-h-64 flex-col gap-2 overflow-hidden">
                    {teaser.map((m, i) =>
                      m.author ? (
                        <div
                          key={i}
                          className={`max-w-[85%] rounded-[10px] px-3 py-2 text-sm ${m.author === me ? 'self-end bg-leaf-light' : 'self-start border border-sand bg-surface'}`}
                        >
                          {m.author !== me && <div className="mb-0.5 text-xs font-bold text-leaf-dark">{m.author}</div>}
                          {m.attachment && (
                            <div className="flex items-center gap-1.5 text-ink/70">
                              <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden />
                              <span className="truncate">{m.attachment}</span>
                            </div>
                          )}
                          {m.text && <p className="whitespace-pre-line break-words">{m.text.length > 220 ? `${m.text.slice(0, 220)}…` : m.text}</p>}
                          <div className="mt-0.5 text-end text-[11px] text-ink/60">{timeFmt.format(m.time)}</div>
                        </div>
                      ) : (
                        <p key={i} className="self-center rounded-full bg-sand/60 px-3 py-0.5 text-center text-xs text-ink/70">
                          {m.text}
                        </p>
                      )
                    )}
                    {hiddenCount > 0 && (
                      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper to-transparent" />
                    )}
                  </div>
                  {hiddenCount > 0 && <p className="mt-2 text-sm font-semibold">{b.more(hiddenCount.toLocaleString(intlLocale[locale]))}</p>}
                  <button
                    type="button"
                    onClick={preview}
                    disabled={phase === 'working'}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg border border-leaf bg-surface px-3 py-2 text-sm font-semibold text-leaf hover:bg-leaf-light disabled:opacity-50"
                  >
                    <Eye className="h-4 w-4" aria-hidden />
                    {t.tool.preview}
                  </button>
                </div>
              )}
            </>
          )}

          {phase === 'working' && (
            <p className="mb-4 flex items-center gap-2 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark" aria-live="polite">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {status}
            </p>
          )}

          {phase === 'done' && downloadUrl && (
            <div className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm text-leaf-dark">
              <p className="font-semibold">{t.tool.downloaded}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <a href={downloadUrl} download className="underline">
                  {t.tool.downloadAgain}
                </a>
                <button type="button" onClick={reset} className="underline">
                  {t.tool.another}
                </button>
              </div>
            </div>
          )}

          {/* Optional settings stay folded: on a phone they used to push the prices two screens down. */}
          <details className="group mb-5 rounded-lg border border-sand">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {b.options}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="grid gap-4 px-4 pb-4 sm:grid-cols-2">
              <label className="text-sm sm:col-span-2">
                <span className="mb-1 block font-medium">{t.tool.me}</span>
                <select
                  value={me}
                  onChange={(e) => setMe(e.target.value)}
                  className="w-full rounded-lg border border-sand bg-surface px-3 py-2"
                  disabled={phase === 'working'}
                >
                  <option value="">{t.tool.meNone}</option>
                  {chat.authors.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                <span className="mb-1 block font-medium">{t.tool.from}</span>
                <input
                  type="date"
                  value={from}
                  min={dayKey(chat.messages[0].time)}
                  max={to}
                  onChange={(e) => e.target.value && setFrom(e.target.value)}
                  className="w-full rounded-lg border border-sand px-3 py-2"
                  disabled={phase === 'working'}
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block font-medium">{t.tool.to}</span>
                <input
                  type="date"
                  value={to}
                  min={from}
                  max={dayKey(chat.messages[chat.messages.length - 1].time)}
                  onChange={(e) => e.target.value && setTo(e.target.value)}
                  className="w-full rounded-lg border border-sand px-3 py-2"
                  disabled={phase === 'working'}
                />
              </label>
            </div>
          </details>

          <p className="mb-3 text-lg font-bold">{t.tool.choosePlan}</p>
          {!paymentsOn && !isFree && <p className="mb-3 text-sm text-ink/80">{t.tool.paymentsOff}</p>}
          {noPhotos && <p className="mb-3 rounded-lg bg-paper px-4 py-3 text-sm text-ink/85">{b.noPhotos}</p>}
          <div className={`grid gap-3 ${editions.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {editions.map((e) => {
              const plan = t.plans[e];
              const owned = (unlocked != null && RANK[unlocked] >= RANK[e]) || freePlan(e);
              const top = e === featured;
              return (
                <div key={e} className={`relative flex flex-col rounded-xl p-4 ${top ? 'border-2 border-leaf' : 'border border-sand'}`}>
                  {top && (
                    <span className="absolute -top-2.5 start-3 rounded-full bg-leaf px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                      {b.recommended}
                    </span>
                  )}
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold">{plan.name}</span>
                    <span className="text-xl font-extrabold leading-none tracking-tight">{freePlan(e) ? f.free : formatPrice(locale, e)}</span>
                  </div>
                  <p className="mt-1 flex-1 text-xs text-ink/80">{plan.desc}</p>
                  <button
                    type="button"
                    onClick={() => (owned ? purchase(e) : setDialogFor(e))}
                    disabled={phase === 'working' || (!paymentsOn && !owned)}
                    className={`mt-3 flex min-h-[44px] flex-wrap items-center justify-center gap-x-2 rounded-lg px-3 py-2 text-sm font-semibold disabled:opacity-50 ${
                      top ? 'bg-leaf text-white hover:bg-leaf-dark' : 'border border-leaf bg-surface text-leaf hover:bg-leaf-light'
                    }`}
                  >
                    {owned ? <FileText className="h-4 w-4" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
                    {owned ? (
                      freePlan(e) ? f.download : t.tool.buy
                    ) : (
                      <>
                        <span>{b.unlock(formatPrice(locale, e))}</span>
                        <span className="text-xs font-medium opacity-90">({b.once})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs text-ink/80">
            <ShieldCheck className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
            <span>
              {t.oneTime.charAt(0).toUpperCase() + t.oneTime.slice(1)}. {b.guarantee}{' '}
              <a href={`/${locale}/refund`} className="underline underline-offset-2 hover:text-ink">
                {t.footer.refund}
              </a>
            </span>
          </p>
          {phase !== 'working' && phase !== 'done' && (
            <button type="button" onClick={reset} className="mt-4 text-sm text-ink/80 underline">
              {t.tool.another}
            </button>
          )}
        </div>
      )}

      {(phase === 'idle' || phase === 'loading') && !picker ? (
        <TrustStrip locale={locale} />
      ) : (
        <p className="mt-5 flex items-center gap-2 text-xs text-ink/80">
          <Lock className="h-3.5 w-3.5" aria-hidden /> {t.hero.privacy}
        </p>
      )}
    </div>
  );
}
