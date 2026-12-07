'use client';

import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, FileText, Loader2, Lock, Upload } from 'lucide-react';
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
import { countedMessages, formatPrice, isOverFreeLimit } from '@/lib/pricing';
import { clearChat, loadChat, saveChat } from '@/lib/chat-session';
import { trust } from '@/lib/i18n/trust';
import { trackEvent } from '@/lib/track';
import ScreenshotTool from './ScreenshotTool';
import TrustStrip from './TrustStrip';

const isImage = (f: File) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name);

type Phase = 'idle' | 'loading' | 'ready' | 'working' | 'done';
type ErrorCode = keyof UiStrings['tool']['errors'];

const EDITIONS: Edition[] = ['text', 'photos', 'proof'];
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

/** What a page around the converter can trigger (the analyzer's "Export to PDF" button). */
export interface ConverterActions {
  /**
   * One click from the free stats to the PDF: brings the converter into view and,
   * within the same click (so the preview tab is not blocked), downloads the PDF when
   * it is free or already paid, or else opens the preview above the plans to pay.
   */
  start: () => void;
}

export default function ConverterTool({
  locale,
  preloaded,
  actionsRef,
  onReset,
}: {
  locale: Locale;
  /** A chat already loaded elsewhere on the page (analyzer): no import screen. */
  preloaded?: LoadedChat;
  actionsRef?: React.Ref<ConverterActions>;
  /** Replaces the converter's own "start again" (the page owns the chat). */
  onReset?: () => void;
}) {
  const t = ui(locale);
  const f = freeStrings(locale);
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
  const rootRef = useRef<HTMLDivElement>(null);
  const [paidNotice, setPaidNotice] = useState(false);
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
    try {
      if (sessionStorage.getItem(PENDING)) setPaidNotice(true);
    } catch {}
  }, []);

  const restoreUnlock = useCallback(async (loaded: LoadedChat) => {
    let pending: string | null = null;
    try {
      pending = sessionStorage.getItem(PENDING);
    } catch {}
    const id = pending || readUnlocks()[loaded.sha256];
    if (!id) return;
    const edition = await verifyPurchase(id, loaded.sha256).catch(() => null);
    if (!edition) return;
    setUnlocked((u) => (u && RANK[u] >= RANK[edition] ? u : edition));
    rememberUnlock(loaded.sha256, id);
    if (pending) {
      try {
        sessionStorage.removeItem(PENDING);
      } catch {}
      setPaidNotice(false);
    }
  }, []);

  const dateFmt = useMemo(
    () => new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'medium' }),
    [locale]
  );

  const reset = () => {
    clearChat();
    if (onReset) return onReset();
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

  const applyChat = useCallback((loaded: LoadedChat) => {
    setChat(loaded);
    setMe('');
    setFrom(dayKey(loaded.messages[0].time));
    setTo(dayKey(loaded.messages[loaded.messages.length - 1].time));
    setUnlocked(null);
    setDownloadUrl(null);
    photoCache.current = null;
    setShots(null);
    setPhase('ready');
  }, []);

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
      applyChat(loaded);
      trackEvent('chat_loaded');
      if (isOverFreeLimit(loaded.messages)) trackEvent('limit_reached', 'messages');
      if (paymentsOn) restoreUnlock(loaded);
      saveChat(loaded);
    } catch (e: any) {
      if (e?.code !== 'cancelled') {
        setError((e?.code as ErrorCode) || 'generic');
        trackEvent('load_failed', e?.code || 'generic');
      }
      setPhase('idle');
      if (inputRef.current) inputRef.current.value = '';
    }
  }, [restoreUnlock, pickThread, paymentsOn, applyChat]);

  // A chat preloaded by the page: unlock it if this device already paid for it.
  useEffect(() => {
    if (preloaded && paymentsOn) restoreUnlock(preloaded);
  }, [preloaded, paymentsOn, restoreUnlock]);

  // The chat this tab already loaded (on the analyzer, before a reload or a payment
  // page): pick it up again instead of asking for the file a second time.
  // Not an event: the visit that loaded it already counted it.
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const [restoredChat, setRestoredChat] = useState<LoadedChat | null>(null);
  useEffect(() => {
    if (preloaded) return;
    let alive = true;
    loadChat().then((saved) => {
      if (!alive || !saved || phaseRef.current !== 'idle') return; // the visitor dropped a file meanwhile
      applyChat(saved);
      setRestoredChat(saved);
    });
    return () => {
      alive = false;
    };
  }, [preloaded, applyChat]);
  useEffect(() => {
    if (restoredChat && paymentsOn) restoreUnlock(restoredChat);
  }, [restoredChat, paymentsOn, restoreUnlock]);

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
      if (!granted && isFree && edition !== 'proof') granted = edition;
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
        const txn = await buyEdition(edition, locale, chat.sha256);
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
      trackEvent('pdf_generated', granted);
      setPhase('done');
    } catch {
      trackEvent('export_blocked', 'error');
      setError('generic');
      setPhase('ready');
    }
  };

  const attachments = chat ? (chat.messages.map((m) => m.attachment).filter(Boolean) as string[]) : [];
  const photoCount = chat ? countPhotos(chat.media, attachments) : 0;
  // LINE and KakaoTalk exports are text only: no photos to add, so the "with photos" edition would equal the text one.
  const textOnly = chat?.app === 'line' || chat?.app === 'kakao';
  const editions = textOnly ? EDITIONS.filter((e) => e !== 'photos') : EDITIONS;
  const messageCount = chat ? countedMessages(chat.messages) : 0;
  /** Short chats: text and photos PDFs are free, no checkout. */
  const isFree = chat != null && !isOverFreeLimit(chat.messages);
  const freePlan = (e: Edition) => isFree && e !== 'proof';

  useImperativeHandle(actionsRef, () => ({
    start: () => {
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!chat || phase === 'working') return;
      // Same rules as the plan buttons below: nothing here skips the limit or the checkout.
      if (unlocked) purchase(unlocked);
      else if (isFree) purchase(textOnly ? 'text' : 'photos');
      else preview();
    },
  }));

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
    <div ref={rootRef} id="tool" className="scroll-mt-24 rounded-[20px] border border-sand bg-surface p-4 shadow-[0_24px_60px_-28px_rgba(37,84,232,.35)] sm:p-6">
      {paidNotice && !chat && (
        <p role="status" className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {t.tool.paidReload}
        </p>
      )}
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {t.tool.errors[error]}
        </p>
      )}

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

          <div className="mb-6 grid gap-4 sm:grid-cols-2">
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

          {/* The free preview is the first step after loading: it is what convinces people to buy. */}
          {isFree && (
            <p className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">{f.freeNote(siteConfig.free.messages)}</p>
          )}

          {!unlocked && !isFree && (
            <p className="mb-3 rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
              {trust[locale].over(messageCount.toLocaleString(intlLocale[locale]), siteConfig.free.messages, formatPrice(locale, 'text'))}
            </p>
          )}

          {!unlocked && !isFree && (
            <button
              type="button"
              onClick={preview}
              disabled={phase === 'working'}
              className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-5 py-4 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
            >
              <Eye className="h-5 w-5" aria-hidden />
              {t.tool.preview}
            </button>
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

          <p className="mb-3 text-lg font-bold">{t.tool.choosePlan}</p>
          {!paymentsOn && !isFree && <p className="mb-3 text-sm text-ink/80">{t.tool.paymentsOff}</p>}
          <div className={`grid gap-3 ${editions.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {editions.map((e) => {
              const plan = t.plans[e];
              const owned = (unlocked != null && RANK[unlocked] >= RANK[e]) || freePlan(e);
              return (
                <div key={e} className={`flex flex-col rounded-xl p-4 ${e === (editions.includes('photos') ? 'photos' : 'proof') ? 'border-2 border-leaf' : 'border border-sand'}`}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-semibold">{plan.name}</span>
                    <span className="text-xl font-extrabold leading-none tracking-tight">{freePlan(e) ? f.free : formatPrice(locale, e)}</span>
                  </div>
                  <p className="mt-1 flex-1 text-xs text-ink/80">{plan.desc}</p>
                  <button
                    type="button"
                    onClick={() => purchase(e)}
                    disabled={phase === 'working' || (!paymentsOn && !owned)}
                    className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-leaf px-3 py-2 text-sm font-semibold text-white hover:bg-leaf-dark disabled:opacity-50"
                  >
                    {owned ? <FileText className="h-4 w-4" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
                    {freePlan(e) ? f.download : t.tool.buy}
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-ink/80">{t.oneTime}</p>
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
