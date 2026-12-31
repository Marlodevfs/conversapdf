'use client';

import React, { Fragment, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Download, FileText, Loader2, Lock, Paperclip, Upload } from 'lucide-react';
import type { Locale } from '@/config/site';
import { hasFeature, siteConfig } from '@/config/site';
import type { UiStrings } from '@/lib/i18n/ui';
import { useStrings } from '@/components/strings/context';
import { intlLocale } from '@/lib/i18n/intl';
import type { LoadedChat } from '@/lib/whatsapp/load';
import { unlockKey } from '@/lib/unlock-key';
import type { Edition, PdfImage } from '@/lib/pdf/ChatDocument';
import { useThreadPicker } from './ThreadPicker';
import { openCheckout } from '@/lib/pay-client';
import { forgetCheckout, isUnlocked, markUnlocked, PENDING, rememberCheckout, settleCheckout, takePendingCheckout, useUnlocked } from '@/lib/unlocks';
import { countPhotos, preparePhotos } from '@/lib/images';
import { useDisplayPrice } from '@/lib/use-price';
import { maskChat, maskPhones } from '@/lib/pdf/mask-phones';
import { estimatePages } from '@/lib/pdf/estimate';
import { clearPending, loadPending, savePending } from '@/lib/pending-store';
import { firstPhotoIndex } from '@/lib/preview-photo';
import { photoAlt, SAMPLE_PAGES, samples } from '@/lib/sample-chat';
import UnlockPanel from './UnlockPanel';
import PaidPreview from './PaidPreview';
import Price from './Price';
import { useCheckoutIntro } from './CheckoutIntro';
import ImportHelp from './ImportHelp';
import ReviewAsk from './ReviewAsk';
import { trackEvent } from '@/lib/track';
import ScreenshotTool from './ScreenshotTool';
import TrustStrip from './TrustStrip';
import type { ViewerStrings } from '@/lib/i18n/viewer';

/** Downloaded only on the page that shows it, once a chat is open. */
const ChatViewer = lazy(() => import('./ChatViewer'));

const isImage = (f: File) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name);

type Phase = 'idle' | 'loading' | 'ready' | 'working' | 'done';
type ErrorCode = keyof UiStrings['tool']['errors'];

const EDITIONS: Edition[] = ['text', 'photos', 'proof'];
/** The file is not a chat export: show how to export one instead of a bare error. */
export const IMPORT_ERRORS: ErrorCode[] = ['no-chat-file', 'not-whatsapp', 'not-text', 'bad-zip', 'empty'];
const MAX_BYTES = 1024 * 1024 * 1024;
/** Phones have far less memory: past this, the tab would crash without a word. */
const MAX_BYTES_MOBILE = 400 * 1024 * 1024;
const isMobile = () => typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);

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

/** Lays out the PDF in the Web Worker (on the page when there is none). */
async function buildPdf(opts: {
  chat: LoadedChat;
  locale: Locale;
  edition: Edition;
  me: string | null;
  from: string;
  to: string;
  preview: boolean;
  images: Record<string, PdfImage>;
  branded?: boolean;
  hidePhones: boolean;
}): Promise<Blob> {
  const { runJob } = await import('@/lib/workers/heavy');
  const { chat } = opts;
  const messages = chat.messages.filter((m) => {
    const d = dayKey(m.time);
    return d >= opts.from && d <= opts.to;
  });
  // Only what the document draws is sent: never the media files themselves.
  const drawn = { title: chat.title, authors: chat.authors, messages, me: opts.me, sourceName: chat.sourceName };
  return runJob('chatPdf', {
    ...(opts.hidePhones ? maskChat(drawn) : drawn),
    phonesHidden: opts.hidePhones,
    locale: opts.locale,
    edition: opts.edition,
    images: opts.images,
    sha256: chat.sha256,
    app: chat.app,
    sourceSize: chat.sourceSize,
    generatedAt: Date.now(),
    hasSeconds: chat.hasSeconds,
    preview: opts.preview,
    branded: opts.branded,
  });
}

/** A photo of the export, shown in the preview as the paid PDF draws it. It never leaves the page. */
function Thumb({ bytes, alt }: { bytes: Uint8Array; alt: string }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const u = URL.createObjectURL(new Blob([bytes as BlobPart]));
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [bytes]);
  return url ? <img src={url} alt={alt} className="mb-1 block h-auto w-40 max-w-full" /> : null;
}

export default function ConverterTool({ locale, preloaded, help = `/${locale}#how`, viewer }: { locale: Locale; preloaded?: LoadedChat; help?: string; /** Also shows the chat itself, to read it in the page. */ viewer?: ViewerStrings }) {
  const S = useStrings();
  const price = useDisplayPrice(locale);
  const t = S.ui;
  const f = S.free;
  const b = S.buy;
  const P = S.paywall;
  /** The offer is the same under the analyzer's free statistics: the events say where it was bought. */
  const kind = preloaded ? 'analyzer' : 'chat';
  const [shots, setShots] = useState<File[] | null>(null);
  const [phase, setPhase] = useState<Phase>(preloaded ? 'ready' : 'idle');
  const [error, setError] = useState<ErrorCode | null>(null);
  const [chat, setChat] = useState<LoadedChat | null>(preloaded ?? null);
  /** The made-up sample chat: every version is free, evidence included. */
  const [isSample, setIsSample] = useState(false);
  const [me, setMe] = useState<string>(preloaded?.me ?? '');
  const [hidePhones, setHidePhones] = useState(false);
  /** Paid for on this device (by the export's SHA-256), here or on the analyzer above. */
  const paid = useUnlocked(unlockKey(chat));
  const [from, setFrom] = useState(preloaded ? dayKey(preloaded.messages[0].time) : '');
  const [to, setTo] = useState(preloaded ? dayKey(preloaded.messages[preloaded.messages.length - 1].time) : '');
  const [status, setStatus] = useState('');
  const [dragging, setDragging] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const photoCache = useRef<Record<string, PdfImage> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [paidNotice, setPaidNotice] = useState(false);
  /** A chat restored after a payment reload: build its PDF as soon as the purchase is confirmed. */
  const [autoBuild, setAutoBuild] = useState(false);
  const [restored, setRestored] = useState(false);
  const { pickThread, picker } = useThreadPicker(locale);
  const { ask, intro } = useCheckoutIntro(locale, kind);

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
    // The payment page reloaded the tab: bring back the chat saved before the checkout opened.
    const settled = settleCheckout();
    setPaidNotice(settled);
    loadPending().then(async (saved) => {
      if (!saved) {
        takePendingCheckout(); // already settled: the visitor selects the same file again, now unlocked
        return;
      }
      await clearPending();
      if (saved.kind === 'shots') {
        if (hasFeature(locale, 'screens')) setShots(saved.files); // the screenshot tool restores its own purchase
        trackEvent('checkout_restored', 'screenshots');
        return;
      }
      setChat(saved.chat);
      setMe(saved.me);
      setHidePhones(saved.hidePhones ?? false);
      setFrom(saved.from);
      setTo(saved.to);
      setPhase('ready');
      setRestored(true);
      trackEvent('checkout_restored', 'chat');
      // Polar sent the visitor back with ?checkout_id=: the payment went through.
      if (takePendingCheckout()) {
        markUnlocked(unlockKey(saved.chat)!);
        setPaidNotice(false);
        setAutoBuild(true);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    setIsSample(false);
    setShots(null);
    setError(null);
    setDownloadUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return null;
    });
    photoCache.current = null;
    if (inputRef.current) inputRef.current.value = '';
  };

  /** `sampleSide`: set for the made-up sample only, the name the visitor plays in it. */
  const handleFiles = useCallback(async (list: FileList | File[], sampleSide?: string) => {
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
    if (files.every(isImage)) return setError('not-text');
    if (files.reduce((sum, f) => sum + f.size, 0) > (isMobile() ? MAX_BYTES_MOBILE : MAX_BYTES)) return setError('too-big');
    setPhase('loading');
    try {
      const { loadChatFiles } = await import('@/lib/whatsapp/load');
      const loaded = await loadChatFiles(
        await Promise.all(files.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) }))),
        { pickThread }
      );
      setChat(loaded);
      setIsSample(sampleSide != null);
      setMe(sampleSide ?? loaded.me ?? '');
      setHidePhones(false);
      setFrom(dayKey(loaded.messages[0].time));
      setTo(dayKey(loaded.messages[loaded.messages.length - 1].time));
      setDownloadUrl(null);
      photoCache.current = null;
      setPhase('ready');
      trackEvent('chat_loaded', loaded.app);
      const count = loaded.messages.filter((m) => m.author).length;
      trackEvent('chat_size', count <= 25 ? 'le25' : count <= 100 ? 'le100' : count <= 500 ? 'le500' : count <= 2000 ? 'le2000' : 'gt2000');
      if (count > siteConfig.free.messages) trackEvent('limit_reached', 'messages');
    } catch (e: any) {
      if (e?.code !== 'cancelled') {
        setError((e?.code as ErrorCode) || 'generic');
        trackEvent('load_failed', e?.code || 'generic');
      }
      setPhase('idle');
      if (inputRef.current) inputRef.current.value = '';
    }
  }, [pickThread]);

  const photos = async (edition: Edition): Promise<Record<string, PdfImage>> => {
    if (!chat || edition === 'text') return {};
    if (photoCache.current) return photoCache.current;
    const wanted = chat.messages.map((m) => m.attachment).filter(Boolean) as string[];
    photoCache.current = await preparePhotos(chat.media, wanted, (d, total) => setStatus(t.tool.preparingPhotos(d, total)));
    return photoCache.current;
  };

  const preview = async () => {
    if (!chat || !previewEdition) return;
    // Open the tab now (inside the click) so pop-up blockers allow it.
    const win = window.open('', '_blank');
    trackEvent('preview_opened', 'chat');
    setPhase('working');
    setStatus(t.tool.previewing);
    try {
      // The preview draws the first messages, and the first photo when it comes later: only prepare those.
      const shown = inRange.slice(0, siteConfig.previewMessages);
      if (firstPhoto) shown.push(firstPhoto);
      const wanted = shown.map((m) => m.attachment).filter(Boolean) as string[];
      const images = photoCache.current ?? (await preparePhotos(chat.media, wanted));
      setStatus(t.tool.previewing);
      const blob = await buildPdf({ chat, locale, edition: previewEdition, me: me || null, from, to, preview: true, images, hidePhones });
      const url = URL.createObjectURL(blob);
      if (win) win.location.href = url;
      else window.location.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 5 * 60 * 1000); // the tab has loaded it by then
      setPhase('ready');
    } catch (e) {
      console.error('[pdf]', e);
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
    const name = chat?.title || chat?.authors.join(' ') || 'conversation';
    a.download = `${slug(hidePhones ? maskPhones(name) : name)}-${edition}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  /**
   * Builds and downloads a full PDF. Checks the unlock itself (not only the
   * buttons shown): the text PDF of any chat, the photos of a short one, everything once paid.
   */
  const exportPdf = async (edition: Edition) => {
    if (!chat) return;
    const free = edition === 'text' || (chat.messages.filter((m) => m.author).length <= siteConfig.free.messages && (edition !== 'proof' || isSample));
    const paid = isUnlocked(unlockKey(chat));
    if (!free && !paid) {
      trackEvent('export_blocked', 'payment');
      setError('payment');
      setPhase('ready');
      return;
    }
    setPhase('working');
    // The version asked for: a payment unlocks them all.
    const images = await photos(edition);
    setStatus(t.tool.generating);
    const blob = await buildPdf({ chat, locale, edition, me: me || null, from, to, preview: false, images, branded: !paid && edition !== 'proof', hidePhones });
    download(blob, edition);
    trackEvent('pdf_generated', `${edition}-${paid ? 'paid' : 'free'}`);
    setPhase('done');
  };

  const purchase = async (edition: Edition) => {
    if (!chat) return;
    setError(null);
    try {
      const free = freePlan(edition);
      if (!free && !isUnlocked(unlockKey(chat))) {
        if (!(await ask(offer))) return;
        // Kept on this device while paying, in case the payment page reloads the tab (see lib/pending-store).
        await savePending({ kind: 'chat', chat, me, from, to, hidePhones });
        rememberCheckout(unlockKey(chat)!);
        let ok: boolean;
        try {
          ok = await openCheckout(kind);
        } finally {
          forgetCheckout();
          await clearPending();
        }
        if (!ok) return; // checkout closed
        markUnlocked(unlockKey(chat)!);
      }
      await exportPdf(edition);
    } catch (e) {
      console.error('[pdf]', e);
      trackEvent('export_blocked', 'error');
      setError('generic');
      setPhase('ready');
    }
  };

  // A chat restored after the payment page reloaded the tab: build the PDF as soon as the purchase is confirmed.
  useEffect(() => {
    if (!autoBuild || !chat || !paid) return;
    setAutoBuild(false);
    purchase(firstEdition);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoBuild, paid, chat]);

  const attachments = chat ? (chat.messages.map((m) => m.attachment).filter(Boolean) as string[]) : [];
  const photoCount = chat ? countPhotos(chat.media, attachments) : 0;
  // LINE and KakaoTalk exports are text only: no photos to add, so the "with photos" edition would equal the text one.
  const textOnly = chat?.app === 'line' || chat?.app === 'kakao';
  // An export without photos would make the photo edition a copy of the text one: never sell it (unless already bought).
  const noPhotos = chat != null && !textOnly && photoCount === 0;
  const editions = textOnly || noPhotos ? EDITIONS.filter((e) => e !== 'photos') : EDITIONS;
  const messageCount = chat ? chat.messages.filter((m) => m.author).length : 0;
  /** Short chats: the photos PDF is free too, no checkout. */
  const isFree = chat != null && messageCount <= siteConfig.free.messages;
  /** What one payment buys for this file: a short chat already has its photos for free. */
  const offer = `${editions.includes('photos') && !isFree ? `${t.plans.photos.name} + ` : ''}${t.plans.proof.name}`;
  /** What the evidence edition adds, without its first line ("everything in..."). Many exports carry no seconds: never promise them. */
  const proofPoints = t.plans.proof.features.slice(1).filter((_, i) => i !== 2 || chat?.hasSeconds);
  const freePlan = (e: Edition) => e === 'text' || (isFree && (e !== 'proof' || isSample));
  /** One payment unlocks every version. */
  const allUnlocked = paid;
  /** The free text PDF, offered first under the summary (not for the sample, free in every version, nor once paid). */
  const freeFirst = chat != null && !allUnlocked && !isSample;
  /** Before paying, the evidence edition has its own offer (UnlockPanel) and is not one line of the list. */
  const gridEditions = editions.filter((e) => !(freeFirst && e !== 'photos'));
  /** Built right after the payment: the photos version when it was paid for, the evidence one otherwise. */
  const firstEdition: Edition = editions.includes('photos') && !isFree ? 'photos' : 'proof';
  const inRange = chat
    ? chat.messages.filter((m) => {
        const d = dayKey(m.time);
        return d >= from && d <= to;
      })
    : [];
  /** The first messages of the PDF, drawn in the page: what the visitor is about to buy, without opening anything. */
  const firstMessages = inRange.slice(0, siteConfig.previewMessages);
  /** Phone numbers hidden here too when the option is on, exactly as in the PDF. */
  const shown = chat && hidePhones
    ? maskChat({ title: chat.title, authors: chat.authors, messages: firstMessages, me: me || null, sourceName: chat.sourceName })
    : { title: chat?.title ?? null, authors: chat?.authors ?? [], messages: firstMessages, me: me || null };
  const teaser = shown.messages;
  /** The first photo of the export, for the preview of the paid version. */
  const photoAt = editions.includes('photos') && chat ? firstPhotoIndex(inRange, (n) => !!chat.media[n]) : -1;
  const firstPhoto = photoAt >= 0 ? inRange[photoAt] : null;
  /** The evidence edition shows everything the payment adds. In Arabic its PDF still has drawing faults: the photos one, as before. */
  const previewEdition: Edition | null = locale !== 'ar' ? 'proof' : editions.includes('photos') ? 'photos' : null;
  const rangeCount = inRange.filter((m) => m.author).length;
  const nf = new Intl.NumberFormat(intlLocale[locale]);
  /** The real figures of this file, for the offer and the banner over the blurred rest. */
  const pages = chat ? estimatePages(inRange, { photos: editions.includes('photos') }) : 0;
  const range = from && to ? `${dateFmt.format(Date.parse(from))} – ${dateFmt.format(Date.parse(to))}` : '';
  const hourFmt = new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', timeStyle: 'short' });

  /** Drawn right before the offer, and under the versions of the sample chat. */
  const paidPreview = chat && !paid && inRange.length > 0 && (
    <PaidPreview
      locale={locale}
      title={shown.title || shown.authors.join(', ')}
      authors={shown.authors}
      sourceName={hidePhones ? maskPhones(chat.sourceName) : chat.sourceName}
      sha256={chat.sha256}
      range={range}
      count={nf.format(inRange.length)}
      photo={
        firstPhoto?.attachment && !isFree
          ? {
              file: firstPhoto.attachment,
              message: hidePhones ? maskChat({ title: null, authors: chat.authors, messages: [firstPhoto], me: null, sourceName: '' }).messages[0] : firstPhoto,
            }
          : null
      }
      media={chat.media}
      onOpen={previewEdition && !isSample ? preview : undefined}
      disabled={phase === 'working'}
    />
  );

  const offerPanel = (
    <UnlockPanel
      locale={locale}
      kind={kind}
      title={offer}
      subtitle={t.plans.proof.desc}
      points={[...(editions.includes('photos') && !isFree ? [t.plans.photos.desc] : []), ...proofPoints, P.chat.clean]}
      cta={isFree ? `${offer} — ${price}` : P.chat.cta}
      reassure={P.chat.reassure}
      onUnlock={() => purchase(firstEdition)}
      disabled={phase === 'working'}
      // A short chat can leave with its free PDFs, and reading a chat is free: no buy bar over them.
      pinned={!isFree && !viewer}
    />
  );

  if (shots) {
    return (
      <div id="tool" className="scroll-mt-24">
        <p role="status" className="mb-3 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {S.screens.switched}
        </p>
        <ScreenshotTool locale={locale} initialFiles={shots} onReset={reset} />
      </div>
    );
  }

  return (
    <div id="tool" data-chat-ready={chat ? '' : undefined} className="min-w-0 scroll-mt-24 border-4 border-ink bg-surface p-4 shadow-[10px_10px_0_#161614] sm:p-5">
      {paidNotice && !chat && (
        <p role="status" className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {t.tool.paidReload}
        </p>
      )}
      {restored && chat && phase !== 'done' && (
        <p role="status" className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {b.restored}
        </p>
      )}
      {error && IMPORT_ERRORS.includes(error) ? (
        <ImportHelp locale={locale} error={error} />
      ) : (
        error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
            {t.tool.errors[error]}
          </p>
        )
      )}

      {picker}
      {intro}

      {(phase === 'idle' || phase === 'loading') && !picker && (
        <>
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
          className={`flex cursor-pointer flex-col items-center justify-center border-2 border-dashed px-3 py-3 text-center sm:px-6 sm:py-6 lg:[@media(max-height:950px)]:py-2 transition-colors focus-within:border-leaf ${
            dragging ? 'border-leaf bg-leaf-light' : 'border-transparent bg-surface hover:bg-leaf-light'
          }`}
        >
          {phase === 'loading' ? (
            <>
              <Loader2 className="mb-3 h-8 w-8 animate-spin text-leaf" aria-hidden />
              <span className="font-medium">{t.tool.loading}</span>
            </>
          ) : (
            <>
              <Upload className="mb-3 hidden h-7 w-7 text-ink sm:block lg:[@media(max-height:950px)]:hidden" aria-hidden />
              <span className="text-xl font-bold tracking-tight">
                <span className="hidden sm:inline">{t.tool.drop}</span>
                <span className="sm:hidden">{t.tool.dropMobile}</span>
              </span>
              {/* On phones the button comes right under the title, above the fold; the list of formats follows it. */}
              <span className="order-last mt-3 text-sm text-ink/80 sm:order-none sm:mt-1">{t.tool.dropHint}</span>
              <span className="mt-3 sm:mt-4 bg-leaf px-8 py-4 text-lg font-extrabold text-surface hover:bg-leaf-dark">{t.tool.choose}</span>
              <span className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold leading-snug text-ink">
                <Lock className="h-4 w-4 shrink-0" aria-hidden />
                {S.trust.local}
              </span>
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
          {/* No export at hand: a short made-up chat shows the whole flow and every version, free. */}
          {phase === 'idle' && (
            <button
              type="button"
              onClick={async () => {
                trackEvent('sample_loaded', 'chat');
                const { sampleChatFile, sampleMe } = await import('@/lib/sample-file');
                handleFiles([await sampleChatFile(locale)], sampleMe(locale));
              }}
              className="mx-auto mt-3 flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-leaf underline-offset-4 hover:underline"
            >
              <FileText className="h-4 w-4" aria-hidden />
              {S.trust.sample}
            </button>
          )}
          {/* Arrived without an export: straight to the steps for the phone. */}
          {phase === 'idle' && (
            <p className="mt-1 text-center text-sm">
              <a href={help} className="inline-flex min-h-11 items-center px-2 text-ink/80 underline underline-offset-4 hover:text-ink">
                {t.tool.noExport}
              </a>
            </p>
          )}
        </>
      )}

      {chat && phase !== 'idle' && phase !== 'loading' && (
        <div>
          <div className="mb-5 flex items-center gap-2 text-leaf">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
            <p className="text-lg font-semibold text-ink">{t.tool.summary}</p>
          </div>
          <dl className="mb-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div className="rounded-none bg-paper p-3">
              <dt className="text-ink/80">{t.tool.participants}</dt>
              <dd className="font-semibold">{chat.authors.length}</dd>
            </div>
            <div className="rounded-none bg-paper p-3">
              <dt className="text-ink/80">{t.tool.messages}</dt>
              <dd className="font-semibold">{messageCount.toLocaleString(intlLocale[locale])}</dd>
            </div>
            {!textOnly && (
              <div className="rounded-none bg-paper p-3">
                <dt className="text-ink/80">{t.tool.photos}</dt>
                <dd className="font-semibold">{photoCount}</dd>
              </div>
            )}
            <div className="rounded-none bg-paper p-3">
              <dt className="text-ink/80">{t.tool.period}</dt>
              <dd className="font-semibold">
                {dateFmt.format(chat.messages[0].time)} – {dateFmt.format(chat.messages[chat.messages.length - 1].time)}
              </dd>
            </div>
          </dl>

          {chat.dateOrderGuessed && (
            <div className="mb-6 flex flex-col gap-3 rounded-none border border-amber-300 bg-amber-50 p-4 text-sm text-ink sm:flex-row sm:items-center sm:justify-between">
              <p>{S.dateCheck.note(longDateFmt.format(chat.messages[0].time))}</p>
              <button
                type="button"
                onClick={swapDates}
                className="shrink-0 rounded-none border border-ink/20 bg-surface px-3 py-2 font-semibold hover:bg-paper"
              >
                {S.dateCheck.swap}
              </button>
            </div>
          )}

          {viewer && (
            <Suspense fallback={<div className="mb-5 h-[70vh] max-h-[720px] border-2 border-ink bg-sheet" />}>
              <ChatViewer key={unlockKey(chat)} locale={locale} chat={chat} me={me} onMe={setMe} strings={viewer} />
            </Suspense>
          )}

          {/* The text PDF of any chat is free: offered right under the summary, before the preview and the paid versions. */}
          {freeFirst && (
            <div className="mb-4 rounded-xl border border-sand p-4 sm:p-5">
              <p className="font-bold leading-snug">{S.trust.over(nf.format(rangeCount))}</p>
              <button
                type="button"
                onClick={() => purchase('text')}
                disabled={phase === 'working'}
                className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-2.5 text-base font-bold text-surface hover:bg-leaf-dark disabled:opacity-50"
              >
                <FileText className="h-5 w-5 shrink-0" aria-hidden />
                {f.download}
              </button>
            </div>
          )}

          {/* The free preview is the first step after loading: it is what convinces people to buy. */}
          {isFree && (
            <p className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">{f.freeNote(siteConfig.free.messages)}</p>
          )}

          {!paid && teaser.length > 0 && (
            <section className="mb-4 rounded-xl border border-sand bg-paper/60 p-3 sm:p-4" aria-label={b.previewTitle}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/70">{b.previewTitle}</p>
              {/* Page 1 of the visitor's own PDF, laid out as the PDF draws it: they see what they buy before the price. */}
              <div className="rounded-[2px] bg-sheet px-3 pb-3 pt-3 font-doc text-sheet-ink shadow-[0_1px_0_rgba(15,23,42,.04),0_18px_40px_-22px_rgba(15,23,42,.35)] sm:px-5">
                <div className="flex items-center justify-between gap-3 border-b border-sheet-line pb-2 text-[11px] text-sheet-muted">
                  <span className="min-w-0 truncate">{isSample ? samples[locale].file : shown.title || shown.authors.join(', ')}</span>
                  <span className="shrink-0 font-bold">ConversaPDF</span>
                </div>
                <div tabIndex={0} role="group" aria-label={b.previewTitle} className="mt-2 flex max-h-[15rem] w-full sm:max-h-[26rem] flex-col gap-2 overflow-y-auto overscroll-contain pe-1 [contain:inline-size]">
                  {teaser.map((m, i) => {
                    const day = dayKey(m.time);
                    const newDay = i === 0 || dayKey(teaser[i - 1].time) !== day;
                    return (
                      <Fragment key={i}>
                        {newDay && (
                          <p className="my-1 self-center rounded-[999px] bg-[#e9e3d3] px-3 py-0.5 text-[11px] text-sheet-muted">{longDateFmt.format(m.time)}</p>
                        )}
                        {m.author ? (
                          <div
                            className={`min-w-0 max-w-[85%] rounded-[10px] px-3 py-2 text-[13.5px] leading-snug ${m.author === shown.me ? 'self-end bg-sheet-tint' : 'self-start border border-sheet-line bg-sheet'}`}
                          >
                            {m.author !== shown.me && <div className="mb-0.5 text-[11px] font-bold text-[#155741]">{m.author}</div>}
                            {m.attachment && (freePlan('photos') || paid) && chat.media[m.attachment] && /\.(jpe?g|png|webp)$/i.test(m.attachment) ? (
                              <Thumb bytes={chat.media[m.attachment]} alt={isSample ? photoAlt[locale] : m.attachment} />
                            ) : m.attachment && (
                              <div className="flex min-w-0 items-center gap-1.5 text-sheet-muted">
                                <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden />
                                <span className="min-w-0 truncate">{m.attachment}</span>
                              </div>
                            )}
                            {m.text && <p className="whitespace-pre-line [overflow-wrap:anywhere]">{m.text.length > 400 ? `${m.text.slice(0, 400)}…` : m.text}</p>}
                            <div className="mt-0.5 text-end text-[10.5px] text-sheet-muted">{hourFmt.format(m.time)}</div>
                          </div>
                        ) : (
                          <p className="self-center rounded-[999px] bg-[#e9e3d3] px-3 py-0.5 text-center text-[11px] text-sheet-muted">{m.text}</p>
                        )}
                      </Fragment>
                    );
                  })}
                </div>
                <div className="mt-2 flex justify-end border-t border-sheet-line pt-2 text-[11px] text-sheet-muted">
                  <span dir="ltr">{isSample ? `2 / ${SAMPLE_PAGES}` : `1 / ${nf.format(Math.max(pages, 1))}`}</span>
                </div>
              </div>
              <p className="mt-3 text-center text-sm text-ink/80">
                {P.metrics(nf.format(rangeCount), nf.format(isSample ? SAMPLE_PAGES : pages), range)}
              </p>
            </section>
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
              {!isSample && <ReviewAsk />}
            </div>
          )}

          {/* Optional settings stay folded: on a phone they used to push the prices two screens down. */}
          <details className="group mb-5 rounded-lg border border-sand">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {b.options}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="grid gap-4 px-4 pb-4 sm:grid-cols-2">
              {noPhotos && <p className="text-sm text-ink/75 sm:col-span-2">{b.noPhotos}</p>}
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
              <label className="flex min-h-11 items-center gap-3 text-sm font-medium sm:col-span-2">
                <input
                  type="checkbox"
                  checked={hidePhones}
                  onChange={(e) => setHidePhones(e.target.checked)}
                  className="h-5 w-5 shrink-0 accent-leaf"
                  disabled={phase === 'working'}
                />
                {b.hidePhones}
              </label>
            </div>
          </details>

          {!allUnlocked && !isFree ? (
            <>
              {paidPreview}
              {offerPanel}
            </>
          ) : (
            <>
              {allUnlocked && phase !== 'working' && (
                // After paying, Safari may block a download that no tap started: this button starts (or restarts) it.
                <button
                  type="button"
                  onClick={() => purchase(firstEdition)}
                  className="mb-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-leaf px-4 py-3 text-base font-bold text-surface hover:bg-leaf-dark"
                >
                  <Download className="h-5 w-5 shrink-0" aria-hidden />
                  {P.downloadFull}
                </button>
              )}
              {gridEditions.length > 0 && <p className="mb-3 text-lg font-bold">{t.tool.choosePlan}</p>}
              {allUnlocked && <p className="mb-3 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">{b.unlocked}</p>}
              <div className="grid gap-3">
                {gridEditions.map((e) => {
                  const plan = t.plans[e];
                  const owned = allUnlocked || freePlan(e);
                  return (
                    <div key={e} className="flex flex-col gap-3 border border-sand p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-semibold">{plan.name}</span>
                        {!allUnlocked && (
                          <span className="text-lg font-extrabold leading-none tracking-tight">{isSample && e === 'proof' ? S.trust.sampleFree : owned ? f.free : <Price locale={locale} />}</span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-ink/80">{plan.desc}</p>
                        {isSample && e === 'proof' && <p className="mt-1 text-sm font-semibold">{S.trust.yourFiles(price)}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => purchase(e)}
                        disabled={phase === 'working'}
                        className={`flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50 ${
                          owned ? 'bg-leaf text-surface hover:bg-leaf-dark' : 'border border-leaf bg-surface text-leaf hover:bg-leaf-light'
                        }`}
                      >
                        {owned ? <FileText className="h-4 w-4" aria-hidden /> : <Lock className="h-4 w-4 shrink-0" aria-hidden />}
                        {owned ? (
                          freePlan(e) ? P.download : t.tool.buy
                        ) : (
                          <span>{b.unlock(price)}</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
              {paidPreview && <div className={gridEditions.length > 0 ? 'mt-6' : ''}>{paidPreview}</div>}
              {freeFirst && offerPanel}
              {/* The sample is free in every version: say what a real chat costs instead of the payment terms. */}
              {isSample && <p className="mt-3 text-sm text-ink/80">{S.trust.limits(siteConfig.free.screenshots, price, t.plans.proof.name)}</p>}
            </>
          )}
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
        <p className="mt-5 flex items-center gap-2 text-sm text-ink/80">
          <Lock className="h-3.5 w-3.5" aria-hidden /> {t.hero.privacy}
        </p>
      )}
    </div>
  );
}
