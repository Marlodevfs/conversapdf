'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Eye, FileText, ImagePlus, Loader2, Lock, Upload, X } from 'lucide-react';
import { siteConfig, type Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { intlLocale, pdfStrings } from '@/lib/i18n/pdf';
import { freeStrings, screenStrings } from '@/lib/screens/i18n';
import { trackEvent } from '@/lib/track';
import { formatPrice } from '@/lib/pricing';
import type { Edition, PdfImage } from '@/lib/pdf/ChatDocument';
import type { PdfShot, ShotEdition } from '@/lib/pdf/ScreenshotDocument';
import { buyEdition, usePaymentsEnabled, verifyPurchase } from '@/lib/pay-client';
import { PENDING, readUnlocks, rememberUnlock, sha256Hex } from '@/lib/unlocks';
import { buy } from '@/lib/i18n/trust';
import { clearPending, loadPending, savePending } from '@/lib/pending-store';
import UnlockPanel from './UnlockPanel';

type Phase = 'idle' | 'loading' | 'ready' | 'working' | 'done';

interface Shot {
  id: string;
  file: File;
  url: string;
  sha: string;
  date: number;
  width: number;
  height: number;
}

const PLANS: ShotEdition[] = ['text', 'proof'];
const RANK: Record<Edition, number> = { text: 0, photos: 1, proof: 2 };
const MAX_SIDE = 1800;
const IMAGE = /\.(jpe?g|png|webp|heic|heif|gif|bmp)$/i;
const isImage = (f: File) => f.type.startsWith('image/') || IMAGE.test(f.name);
const byDate = (a: Shot, b: Shot) => a.date - b.date || a.file.name.localeCompare(b.file.name, undefined, { numeric: true });
const byName = (a: Shot, b: Shot) => a.file.name.localeCompare(b.file.name, undefined, { numeric: true });

function slug(s: string) {
  return (
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase()
      .slice(0, 40) || 'screenshots'
  );
}

/** Screenshots drawn in a preview: the first ones sharp (as many as the free tier), the next ones blurred. */
const PREVIEW_SHARP = siteConfig.free.screenshots;
const PREVIEW_TOTAL = 6;

/**
 * Re-encodes a screenshot as a JPEG sharp enough to read, light enough for a phone.
 * `blur`: for the preview pages past the free ones, drawn from a tiny copy so nothing can be read.
 */
async function toPdfImage(file: File, blur = false): Promise<PdfImage> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  if (blur) {
    // Scaling a ~24px wide copy back up blurs in every browser (canvas filters are missing in some).
    const small = document.createElement('canvas');
    small.width = Math.max(4, Math.round(width / 40));
    small.height = Math.max(4, Math.round(height / 40));
    small.getContext('2d')!.drawImage(bitmap, 0, 0, small.width, small.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(small, 0, 0, width, height);
  } else ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return { src: canvas.toDataURL('image/jpeg', blur ? 0.5 : 0.85), width, height };
}

export default function ScreenshotTool({ locale, initialFiles, onReset }: { locale: Locale; initialFiles?: File[]; onReset?: () => void }) {
  const t = screenStrings(locale);
  const u = ui(locale);
  const f = freeStrings(locale);
  const b = buy[locale];
  const paymentsOn = usePaymentsEnabled();
  const [autoBuild, setAutoBuild] = useState<ShotEdition | null>(null);
  const [restored, setRestored] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [shots, setShots] = useState<Shot[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('');
  const [dragging, setDragging] = useState(false);
  const [setSha, setSetSha] = useState('');
  const [unlocked, setUnlocked] = useState<Edition | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);
  const max = siteConfig.maxScreenshots;
  const isFree = shots.length > 0 && shots.length <= siteConfig.free.screenshots;
  const freePlan = (e: ShotEdition) => isFree && e === 'text';
  const owned = (e: ShotEdition) => freePlan(e) || (unlocked != null && RANK[unlocked] >= RANK[e]);
  // One event per set of screenshots, only once the visitor has added more than the free number.
  const limitSent = useRef(false);
  useEffect(() => {
    if (shots.length === 0) limitSent.current = false;
    else if (shots.length > siteConfig.free.screenshots && !limitSent.current) {
      limitSent.current = true;
      trackEvent('limit_reached', 'screenshots');
    }
  }, [shots.length]);


  useEffect(() => () => urls.current.forEach((x) => URL.revokeObjectURL(x)), []);

  const addFiles = useCallback(
    async (list: FileList | File[]) => {
      const files = Array.from(list).filter(isImage);
      setError(null);
      if (files.length === 0) return setError(t.notImages);
      trackEvent('file_added', 'screenshots');
      setPhase('loading');
      const added: Shot[] = [];
      for (const file of files) {
        try {
          const bitmap = await createImageBitmap(file); // also proves the browser can read it
          const shot: Shot = {
            id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
            file,
            url: URL.createObjectURL(file),
            sha: await sha256Hex(await file.arrayBuffer()),
            date: file.lastModified || 0,
            width: bitmap.width,
            height: bitmap.height,
          };
          bitmap.close();
          urls.current.push(shot.url);
          added.push(shot);
        } catch {
          // Unreadable here (e.g. HEIC outside Safari): skipped.
        }
      }
      setShots((old) => {
        const known = new Set(old.map((x) => x.sha));
        const merged = [...old, ...added.filter((x) => !known.has(x.sha))].sort(byDate);
        if (merged.length > max) setError(t.tooMany(max));
        return merged.slice(0, max);
      });
      // Some files could not be read here (e.g. HEIC outside Safari): say so instead of dropping them silently.
      if (added.length < files.length) setError(t.notImages);
      setPhase('ready');
      setDownloadUrl(null);
      if (inputRef.current) inputRef.current.value = '';
    },
    [t, max]
  );

  // Back from a payment page that reloaded the tab (standalone page: the chat converter is not there to catch it).
  const restoredRef = useRef(false);
  useEffect(() => {
    if (initialFiles?.length) return;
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
      clearPending();
      return;
    }
    loadPending().then(async (saved) => {
      if (saved?.kind !== 'shots') return;
      await clearPending();
      restoredRef.current = true;
      setRestored(true);
      setTitle(saved.title);
      trackEvent('checkout_restored', 'screenshots');
      addFilesRef.current(saved.files);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Files handed over by the chat converter (also after a payment reload on the home page).
  const started = useRef(false);
  const addFilesRef = useRef(addFiles);
  addFilesRef.current = addFiles;
  useEffect(() => {
    if (initialFiles?.length && !started.current) {
      started.current = true;
      let pending = false;
      try {
        pending = Boolean(sessionStorage.getItem(PENDING));
      } catch {}
      if (pending) restoredRef.current = true;
      addFiles(initialFiles);
    }
  }, [initialFiles, addFiles]);

  // The purchase is tied to the set of screenshots, whatever their order.
  useEffect(() => {
    if (shots.length === 0) return setSetSha('');
    let live = true;
    sha256Hex(
      shots
        .map((x) => x.sha)
        .sort()
        .join('\n')
    ).then((h) => live && setSetSha(h));
    return () => {
      live = false;
    };
  }, [shots]);

  useEffect(() => {
    if (!setSha || !paymentsOn) return;
    let pending: string | null = null;
    try {
      pending = sessionStorage.getItem(PENDING);
    } catch {}
    const id = pending || readUnlocks()[setSha];
    if (!id) return;
    verifyPurchase(id, setSha)
      .then((edition) => {
        if (!edition) return;
        setUnlocked((x) => (x && RANK[x] >= RANK[edition] ? x : edition));
        rememberUnlock(setSha, id);
        if (pending) {
          sessionStorage.removeItem(PENDING);
          if (restoredRef.current) setAutoBuild('text'); // the plain PDF first; the evidence one is a click away
        }
      })
      .catch(() => {});
  }, [setSha, paymentsOn]);

  const move = (i: number, d: -1 | 1) =>
    setShots((old) => {
      const j = i + d;
      if (j < 0 || j >= old.length) return old;
      const next = old.slice();
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  const remove = (i: number) =>
    setShots((old) => {
      URL.revokeObjectURL(old[i].url);
      return old.filter((_, k) => k !== i);
    });

  const reset = () => {
    shots.forEach((x) => URL.revokeObjectURL(x.url));
    setShots([]);
    setUnlocked(null);
    setError(null);
    setPhase('idle');
    setDownloadUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return null;
    });
    onReset?.();
  };

  const build = async (edition: ShotEdition, preview: boolean): Promise<Blob> => {
    const [{ pdf }, { ScreenshotDocument }, { registerPdfFonts, fontStackFor, hanHintFor }] = await Promise.all([
      import('@react-pdf/renderer'),
      import('@/lib/pdf/ScreenshotDocument'),
      import('@/lib/pdf/fonts'),
    ]);
    registerPdfFonts();
    const wanted = preview ? shots.slice(0, PREVIEW_TOTAL) : shots;
    const prepared: PdfShot[] = [];
    for (let i = 0; i < wanted.length; i++) {
      setStatus(u.tool.preparingPhotos(i + 1, wanted.length));
      const x = wanted[i];
      const img = await toPdfImage(x.file, preview && i >= PREVIEW_SHARP);
      prepared.push({ name: x.file.name, date: x.date, size: x.file.size, sha256: x.sha, img });
    }
    setStatus(preview ? u.tool.previewing : u.tool.generating);
    // The PDF's own labels, dates and notes are in the page language: their alphabet (Arabic, Thai, CJK) needs its font too.
    const pf = pdfStrings(locale);
    const when = [new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: 'long', timeStyle: 'short' }), new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: 'medium', timeStyle: 'short' })].map((d) => d.format(Date.now()));
    const own = [t.pdfTitle, t.capture(1, 2), t.captures, t.fileDate, t.fingerprint, t.setFingerprint, t.proofNote, t.annex, t.fileName, pf.proofTitle, pf.generatedOn, pf.previewWatermark, pf.previewEnd, pf.page(1, 2), ...when];
    const fonts = fontStackFor([title, ...wanted.map((x) => x.file.name), ...own], { han: hanHintFor(locale) });
    const doc = (
      <ScreenshotDocument
        fonts={fonts}
        locale={locale}
        edition={edition}
        title={title || null}
        shots={prepared}
        totalCount={shots.length}
        setSha256={setSha}
        generatedAt={Date.now()}
        preview={preview}
      />
    );
    return pdf(doc).toBlob();
  };

  const preview = async () => {
    const win = window.open('', '_blank');
    trackEvent('preview_opened', 'screenshots');
    setPhase('working');
    try {
      const blob = await build('text', true);
      const url = URL.createObjectURL(blob);
      if (win) win.location.href = url;
      else window.location.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 5 * 60 * 1000);
    } catch {
      win?.close();
      setError(u.tool.errors.generic);
    }
    setPhase('ready');
  };

  const download = async (edition: ShotEdition) => {
    if (!setSha) return;
    setError(null);
    try {
      let granted: Edition | null = owned(edition) ? (freePlan(edition) ? edition : unlocked) : null;
      if (!granted) {
        const known = readUnlocks()[setSha];
        const previous = known ? await verifyPurchase(known, setSha).catch(() => null) : null;
        if (previous) {
          setUnlocked(previous);
          if (RANK[previous] >= RANK[edition]) granted = previous;
        }
      }
      if (!granted) {
        await savePending({ kind: 'shots', files: shots.map((x) => x.file), title });
        let txn: string | null;
        try {
          txn = await buyEdition(edition, locale, setSha);
        } finally {
          await clearPending();
        }
        if (!txn) return;
        rememberUnlock(setSha, txn);
        setPhase('working');
        setStatus(u.tool.generating);
        granted = await verifyPurchase(txn, setSha);
        if (!granted) {
          trackEvent('export_blocked', 'payment');
          setError(u.tool.errors.payment);
          setPhase('ready');
          return;
        }
        setUnlocked(granted);
      }
      setPhase('working');
      const blob = await build(edition, false);
      const url = URL.createObjectURL(blob);
      setDownloadUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return url;
      });
      const a = document.createElement('a');
      a.href = url;
      a.download = `${slug(title || t.pdfTitle)}${edition === 'proof' ? '-proof' : ''}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      trackEvent('pdf_generated', `screens-${edition}-${freePlan(edition) ? 'free' : 'paid'}`);
      setPhase('done');
    } catch {
      trackEvent('export_blocked', 'error');
      setError(u.tool.errors.generic);
      setPhase('ready');
    }
  };

  useEffect(() => {
    if (!autoBuild || !setSha || !unlocked || RANK[unlocked] < RANK[autoBuild]) return;
    setAutoBuild(null);
    download(autoBuild);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoBuild, unlocked, setSha]);

  const busy = phase === 'working' || phase === 'loading';
  /** One payment unlocks both versions ("proof" includes the other). */
  const allUnlocked = unlocked === 'proof';

  return (
    <div className="rounded-[20px] border border-sand bg-surface p-4 shadow-[0_24px_60px_-28px_rgba(37,84,232,.35)] sm:p-6">
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}
      {restored && shots.length > 0 && phase !== 'done' && (
        <p role="status" className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">
          {b.restored}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        id="shots-input"
        onChange={(e) => {
          if (e.target.files?.length) addFiles(e.target.files);
        }}
      />

      {shots.length === 0 ? (
        <label
          htmlFor="shots-input"
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[14px] border-2 border-dashed px-6 py-9 text-center transition-colors sm:py-14 ${
            dragging ? 'border-leaf bg-leaf-light' : 'border-sand bg-paper/50 hover:border-leaf'
          }`}
        >
          {phase === 'loading' ? (
            <>
              <Loader2 className="mb-3 h-8 w-8 animate-spin text-leaf" aria-hidden />
              <span className="font-medium">{t.loading}</span>
            </>
          ) : (
            <>
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-leaf-light">
                <Upload className="h-6 w-6 text-leaf" aria-hidden />
              </span>
              <span className="text-xl font-bold tracking-tight">
                <span className="hidden sm:inline">{t.drop}</span>
                <span className="sm:hidden">{t.dropMobile}</span>
              </span>
              <span className="mt-1 text-sm text-ink/80">{t.dropHint}</span>
              <span className="mt-1 text-sm font-semibold text-leaf-dark">{t.freeNote(siteConfig.free.screenshots)}</span>
              <span className="mt-6 rounded-full bg-leaf px-6 py-3 font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark">{t.choose}</span>
            </>
          )}
        </label>
      ) : (
        <div>
          <div className="mb-2 flex items-center gap-2 text-leaf">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
            <p className="text-lg font-semibold text-ink">{t.ready(shots.length)}</p>
          </div>
          <p className="mb-3 text-sm text-ink/80">{t.orderHint}</p>
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <button type="button" className="py-1 text-leaf underline" disabled={busy} onClick={() => setShots((o) => o.slice().sort(byDate))}>
              {t.sortDate}
            </button>
            <button type="button" className="py-1 text-leaf underline" disabled={busy} onClick={() => setShots((o) => o.slice().sort(byName))}>
              {t.sortName}
            </button>
          </div>

          <ol className="mb-4 grid max-h-[460px] grid-cols-3 gap-3 overflow-y-auto rounded-xl bg-paper p-3 sm:grid-cols-4 md:grid-cols-5">
            {shots.map((x, i) => (
              <li key={x.id} className="relative flex flex-col rounded-lg border border-sand bg-surface p-1.5">
                <span className="absolute start-2.5 top-2.5 rounded-full bg-ink/80 px-1.5 text-xs font-bold text-white">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.url} alt={x.file.name} className="aspect-[9/16] w-full rounded object-cover object-top" />
                <div className="mt-1.5 flex justify-between">
                  <button type="button" aria-label={t.up} title={t.up} disabled={busy || i === 0} onClick={() => move(i, -1)} className="rounded p-1.5 hover:bg-leaf-light disabled:opacity-30">
                    <ArrowUp className="h-4 w-4" aria-hidden />
                  </button>
                  <button type="button" aria-label={t.down} title={t.down} disabled={busy || i === shots.length - 1} onClick={() => move(i, 1)} className="rounded p-1.5 hover:bg-leaf-light disabled:opacity-30">
                    <ArrowDown className="h-4 w-4" aria-hidden />
                  </button>
                  <button type="button" aria-label={t.remove} title={t.remove} disabled={busy} onClick={() => remove(i)} className="rounded p-1.5 text-red-700 hover:bg-red-50 disabled:opacity-30">
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </li>
            ))}
          </ol>

          <label htmlFor="shots-input" className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-sand px-4 py-2 text-sm font-semibold hover:border-leaf">
            {phase === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ImagePlus className="h-4 w-4 text-leaf" aria-hidden />}
            {t.add}
          </label>

          <label className="mb-6 block text-sm">
            <span className="mb-1 block font-medium">{t.title}</span>
            <input
              type="text"
              value={title}
              maxLength={80}
              placeholder={t.titlePlaceholder}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-sand bg-surface px-3 py-2"
              disabled={busy}
            />
          </label>

          {isFree ? (
            <p className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">{t.freeNote(siteConfig.free.screenshots)}</p>
          ) : (
            !unlocked && (
              <button
                type="button"
                onClick={preview}
                disabled={busy || !setSha}
                className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-5 py-4 text-base font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-lg"
              >
                <Eye className="h-5 w-5" aria-hidden />
                {t.preview}
              </button>
            )
          )}

          {phase === 'working' && (
            <p className="mb-4 flex items-center gap-2 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark" aria-live="polite">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {status}
            </p>
          )}

          {phase === 'done' && downloadUrl && (
            <div className="mb-4 rounded-lg bg-leaf-light px-4 py-3 text-sm text-leaf-dark">
              <p className="font-semibold">{u.tool.downloaded}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <a href={downloadUrl} download className="underline">
                  {u.tool.downloadAgain}
                </a>
                <button type="button" onClick={reset} className="underline">
                  {t.another}
                </button>
              </div>
            </div>
          )}

          {!allUnlocked && !isFree ? (
            <>
              {!paymentsOn && <p className="mb-3 text-sm text-ink/80">{u.tool.paymentsOff}</p>}
              <UnlockPanel
                locale={locale}
                items={PLANS.map((e) => ({ name: t.plans[e].name, desc: t.plans[e].desc }))}
                onUnlock={() => download('text')}
                disabled={busy || !setSha || !paymentsOn}
              />
            </>
          ) : (
            <>
              <p className="mb-3 text-lg font-bold">{u.tool.choosePlan}</p>
              {allUnlocked && <p className="mb-3 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark">{b.unlocked}</p>}
              <div className="grid gap-3 sm:grid-cols-2">
                {PLANS.map((e) => {
                  const plan = t.plans[e];
                  const has = owned(e);
                  return (
                    <div key={e} className="flex flex-col rounded-xl border border-sand p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold">{plan.name}</span>
                        {!allUnlocked && <span className="text-lg font-extrabold leading-none tracking-tight">{has ? f.free : formatPrice(locale)}</span>}
                      </div>
                      <p className="mt-1 flex-1 text-xs text-ink/80">{plan.desc}</p>
                      <button
                        type="button"
                        onClick={() => download(e)}
                        disabled={busy || !setSha || (!paymentsOn && !has)}
                        className={`mt-3 flex min-h-[44px] flex-wrap items-center justify-center gap-x-2 rounded-lg px-3 py-2 text-sm font-semibold disabled:opacity-50 ${
                          has ? 'bg-leaf text-white hover:bg-leaf-dark' : 'border border-leaf bg-surface text-leaf hover:bg-leaf-light'
                        }`}
                      >
                        {has ? <FileText className="h-4 w-4" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
                        {has ? (
                          freePlan(e) ? f.download : u.tool.buy
                        ) : (
                          <>
                            <span>{b.unlock(formatPrice(locale))}</span>
                            <span className="text-xs font-medium opacity-90">({b.once})</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
              {!allUnlocked && (
                <p className="mt-3 text-xs text-ink/80">
                  {u.oneTime.charAt(0).toUpperCase() + u.oneTime.slice(1)}. {b.guarantee}
                </p>
              )}
            </>
          )}
          {phase !== 'working' && phase !== 'done' && (
            <button type="button" onClick={reset} className="mt-4 text-sm text-ink/80 underline">
              {t.another}
            </button>
          )}
        </div>
      )}

      <p className="mt-5 flex items-center gap-2 text-xs text-ink/80">
        <Lock className="h-3.5 w-3.5" aria-hidden /> {u.hero.privacy}
      </p>
    </div>
  );
}
