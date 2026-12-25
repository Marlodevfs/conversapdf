'use client';

import { useMemo, useRef, useState } from 'react';
import { Loader2, Lock, Upload, Sparkles } from 'lucide-react';
import { siteConfig, type Locale } from '@/config/site';
import { analyzerFailEvent, trackEvent } from '@/lib/track';
import type { UiStrings } from '@/lib/i18n/ui';
import { useStrings } from '@/components/strings/context';
import { intlLocale } from '@/lib/i18n/intl';
import type { LoadedChat } from '@/lib/whatsapp/load';
import { unlockKey } from '@/lib/unlock-key';
import { useThreadPicker } from './ThreadPicker';
import { basicStats, computeStats } from '@/lib/whatsapp/stats';
import { useUnlocked } from '@/lib/unlocks';
import ConverterTool from '@/components/ConverterTool';

type ErrorCode = keyof UiStrings['tool']['errors'];

const MAX_BYTES = 1024 * 1024 * 1024;
const MAX_AUTHORS = 8;

/** Languages whose time units ("min", "h") would read as foreign: the browser writes the units. */
const LOCAL_UNITS: readonly Locale[] = ['ja', 'ko', 'th', 'zh-tw', 'ar', 'id', 'tr'];

function duration(ms: number, locale: Locale) {
  const min = Math.round(ms / 60000);
  if (LOCAL_UNITS.includes(locale)) {
    const unit = (n: number, u: 'minute' | 'hour') => new Intl.NumberFormat(intlLocale[locale], { style: 'unit', unit: u, unitDisplay: 'short' }).format(n);
    if (min < 1) return `< ${unit(1, 'minute')}`;
    if (min < 60) return unit(min, 'minute');
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m ? `${unit(h, 'hour')} ${unit(m, 'minute')}` : unit(h, 'hour');
  }
  if (min < 1) return '< 1 min';
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
}

export default function AnalyzerTool({ locale }: { locale: Locale }) {
  const S = useStrings();
  const t = S.ui;
  const a = S.analyzer;
  const [chat, setChat] = useState<LoadedChat | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<ErrorCode | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const nf = useMemo(() => new Intl.NumberFormat(intlLocale[locale]), [locale]);
  const pf = useMemo(() => new Intl.NumberFormat(intlLocale[locale], { style: 'percent', maximumFractionDigits: 0 }), [locale]);
  const df = useMemo(() => {
    const f = new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'long' });
    // French writes the first day of the month as "1er".
    return { format: (t: number) => (locale === 'fr' ? f.format(t).replace(/^1 /, '1er ') : f.format(t)) };
  }, [locale]);
  const weekdayNames = useMemo(() => {
    const f = new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', weekday: 'short' });
    return Array.from({ length: 7 }, (_, i) => f.format(Date.UTC(2024, 0, 1 + i))); // 1 Jan 2024 is a Monday
  }, [locale]);

  const { pickThread, picker } = useThreadPicker(locale);

  /** One payment for this file unlocks the full statistics and every PDF (bought here or in the converter below). */
  const paid = useUnlocked(unlockKey(chat));
  const basic = useMemo(() => (chat ? basicStats(chat.messages) : null), [chat]);
  const full = paid || (basic != null && basic.messages <= siteConfig.free.messages);
  // Computed only once unlocked: hiding the sections is not what locks them.
  const stats = useMemo(() => (chat && full ? computeStats(chat.messages) : null), [chat, full]);

  /** This page is about LINE (ja, zh-tw): its export steps point to the LINE guide. */
  const linePage = a.exportHelp?.guideKey === 'line';

  const handleFiles = async (list: FileList | File[]) => {
    const files = Array.from(list);
    if (!files.length) return;
    setError(null);
    trackEvent('file_added', 'analyzer');
    if (files.reduce((s, f) => s + f.size, 0) > MAX_BYTES) {
      trackEvent('load_failed', 'analyzer-too-big');
      return setError('too-big');
    }
    setLoading(true);
    try {
      const { loadChatFiles, LoadError } = await import('@/lib/whatsapp/load');
      let sources;
      try {
        // A file Android hands over from a cloud app can fail to read (moved, offline, revoked).
        sources = await Promise.all(files.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) })));
      } catch {
        throw new LoadError('generic', 'read_error');
      }
      const loaded = await loadChatFiles(sources, { pickThread });
      setChat(loaded);
      trackEvent('chat_loaded', `analyzer-${loaded.app}`);
      // The converter below is preloaded, so it does not count the free limit itself.
      if (loaded.messages.filter((m) => m.author).length > siteConfig.free.messages) trackEvent('limit_reached', 'messages-analyzer');
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch (e: any) {
      if (e?.code !== 'cancelled') {
        setError((e?.code as ErrorCode) || 'generic');
        if (e?.reason) trackEvent(analyzerFailEvent(e.reason, linePage));
        else trackEvent('load_failed', 'analyzer-generic'); // a bug, not the file: kept apart
      }
      if (inputRef.current) inputRef.current.value = '';
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setChat(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  if (!chat || !basic) {
    return (
      <div className="rounded-[20px] border border-sand bg-surface p-4 shadow-[0_24px_60px_-28px_rgba(37,84,232,.35)] sm:p-6">
        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
            {t.tool.errors[error]}
          </p>
        )}
        {picker}
        {!picker && (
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
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[14px] border-2 border-dashed px-5 py-5 text-center sm:px-6 sm:py-14 transition-colors focus-within:border-leaf ${
            dragging ? 'border-leaf bg-leaf-light' : 'border-sand bg-paper/50 hover:border-leaf'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="mb-3 h-8 w-8 animate-spin text-leaf" aria-hidden />
              <span className="font-medium">{t.tool.loading}</span>
            </>
          ) : (
            <>
              <span className="mb-4 hidden h-14 w-14 items-center justify-center rounded-full bg-leaf-light sm:flex">
                <Upload className="h-6 w-6 text-leaf" aria-hidden />
              </span>
              <span className="text-xl font-bold tracking-tight">{t.tool.drop}</span>
              {/* On phones the button comes right under the title, above the fold; the list of formats follows it. */}
              <span className="order-last mt-3 text-sm text-ink/80 sm:order-none sm:mt-1">{t.tool.dropHint}</span>
              <span className="mt-3 rounded-full sm:mt-6 bg-leaf px-6 py-3 font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark">{t.tool.choose}</span>
              <span className="mt-4 flex items-center justify-center gap-2 text-[15px] font-bold leading-snug text-leaf-dark">
                <Lock className="h-4 w-4 shrink-0" aria-hidden />
                {S.trust.local}
              </span>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept=".zip,.txt,.json,application/zip,text/plain,application/json,image/*,audio/*,video/*"
            multiple
            className="sr-only"
            onChange={(e) => e.target.files?.length && handleFiles(e.target.files)}
          />
        </label>
        {!loading && (
          <button
            type="button"
            onClick={async () => {
              trackEvent('sample_loaded', 'analyzer');
              const { sampleChatFile } = await import('@/lib/sample-file');
              handleFiles([await sampleChatFile(locale)]);
            }}
            className="mx-auto mt-3 flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-leaf underline-offset-4 hover:underline"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            {S.trust.sample}
          </button>
        )}
        </>
        )}
        <p className="mt-5 flex items-center gap-2 text-xs text-ink/80">
          <Lock className="h-3.5 w-3.5" aria-hidden /> {t.hero.privacy}
        </p>
      </div>
    );
  }


  const renderFull = () => {
    if (!stats) return null;
    const shown = stats.authors.slice(0, MAX_AUTHORS);
    const topAuthor = stats.authors[0]?.messages || 1;
    const maxHour = Math.max(...stats.byHour, 1);
    const peakHour = stats.byHour.indexOf(Math.max(...stats.byHour));
    const maxDay = Math.max(...stats.byWeekday, 1);
    return (
      <>
      <section className="rounded-[20px] border border-sand bg-surface p-6">
        <h2 className="text-xl font-bold">{a.perPerson}</h2>
        <ul className="mt-5 space-y-5">
          {shown.map((p) => (
            <li key={p.name}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="truncate font-semibold">{p.name}</span>
                <span className="shrink-0 tabular-nums text-ink/80">
                  <strong className="font-bold text-ink">{nf.format(p.messages)}</strong> ({pf.format(p.messages / stats.messages)})
                </span>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-paper">
                <div className="h-full rounded-full bg-leaf" style={{ width: `${(p.messages / topAuthor) * 100}%` }} />
              </div>
              <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/80">
                <span>
                  <strong className="font-semibold text-ink">{nf.format(Math.round((p.words / Math.max(p.messages - p.media, 1)) * 10) / 10)}</strong> {a.wordsPerMessage}
                </span>
                <span>
                  <strong className="font-semibold text-ink">{nf.format(p.starts)}</strong> {a.starts}
                </span>
                <span>
                  {p.replyMs != null ? (
                    <>
                      {a.reply} <strong className="font-semibold text-ink">{duration(p.replyMs, locale)}</strong>
                    </>
                  ) : (
                    a.noReply
                  )}
                </span>
              </p>
            </li>
          ))}
        </ul>
        {stats.authors.length > MAX_AUTHORS && <p className="mt-4 text-sm text-ink/80">+ {stats.authors.length - MAX_AUTHORS}</p>}
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-[20px] border border-sand bg-surface p-6">
          <h2 className="text-xl font-bold">{a.hours}</h2>
          <div className="mt-6 flex h-36 items-end gap-[3px]" role="img" aria-label={`${a.hours}: ${peakHour}h`}>
            {stats.byHour.map((n, h) => (
              <div
                key={h}
                title={`${h}h: ${nf.format(n)}`}
                className={`flex-1 rounded-t-[3px] ${h === peakHour ? 'bg-leaf' : 'bg-leaf/25'}`}
                style={{ height: `${Math.max((n / maxHour) * 100, n ? 3 : 0)}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs tabular-nums text-ink/80" aria-hidden>
            <span>0h</span>
            <span>6h</span>
            <span>12h</span>
            <span>18h</span>
            <span>23h</span>
          </div>
        </section>

        <section className="rounded-[20px] border border-sand bg-surface p-6">
          <h2 className="text-xl font-bold">{a.weekdays}</h2>
          <ul className="mt-5 space-y-2.5">
            {stats.byWeekday.map((n, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className="w-10 shrink-0 capitalize text-ink/80">{weekdayNames[i]}</span>
                <span className="h-3 flex-1 overflow-hidden rounded-full bg-paper">
                  <span
                    className={`block h-full rounded-full ${n === maxDay ? 'bg-leaf' : 'bg-leaf/25'}`}
                    style={{ width: `${(n / maxDay) * 100}%` }}
                  />
                </span>
                <span className="w-14 shrink-0 text-end tabular-nums">{nf.format(n)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-[20px] border border-sand bg-surface p-6">
        <h2 className="text-xl font-bold">{a.emojis}</h2>
        {stats.topEmojis.length ? (
          <ul className="mt-5 flex flex-wrap gap-3">
            {stats.topEmojis.map((e) => (
              <li key={e.emoji} className="flex items-center gap-2 rounded-full bg-paper py-1.5 ps-2.5 pe-4">
                <span className="text-2xl leading-none">{e.emoji}</span>
                <span className="font-semibold tabular-nums">{nf.format(e.count)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-ink/80">{a.noEmojis}</p>
        )}
      </section>

      {stats.topWords.length > 0 && (
        <section className="rounded-[20px] border border-sand bg-surface p-6">
          <h2 className="text-xl font-bold">{a.topWords}</h2>
          <ol className="mt-5 flex flex-wrap gap-2">
            {stats.topWords.map((w) => (
              <li key={w.word} className="flex items-center gap-2 rounded-full bg-paper py-1.5 ps-3.5 pe-3">
                <span className="font-semibold">{w.word}</span>
                <span className="tabular-nums text-ink/70">{nf.format(w.count)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="grid gap-px overflow-hidden rounded-[20px] border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
        {[
          [a.busiestDay, stats.busiestDay ? df.format(stats.busiestDay.day) : '–', stats.busiestDay ? a.messagesOn(nf.format(stats.busiestDay.count)) : ''],
          [a.streak, a.inARow(nf.format(stats.longestStreak)), a.activeDays(nf.format(stats.activeDays), nf.format(stats.spanDays))],
          [a.media, nf.format(stats.media), ''],
          [a.deleted, nf.format(stats.deleted), ''],
        ].map(([label, value, sub]) => (
          <div key={label} className="bg-surface p-5">
            <p className="text-sm font-medium text-ink/80">{label}</p>
            <p className="mt-1 text-lg font-bold">{value}</p>
            {sub && <p className="text-sm text-ink/80">{sub}</p>}
          </div>
        ))}
      </div>
      </>
    );
  };

  /** Before the payment: the section titles over blurred shapes (no figure of the chat is computed or drawn). */
  const renderLocked = () => (
    <div className="relative overflow-hidden rounded-[20px] border border-sand bg-surface">
      <div aria-hidden className="grid select-none gap-5 p-6 blur-[3px] md:grid-cols-2">
        {[a.perPerson, a.hours, a.weekdays, a.topWords].map((title, i) => (
          <div key={title}>
            <p className="text-xl font-bold">{title}</p>
            {i === 1 ? (
              <div className="mt-5 flex h-24 items-end gap-[3px]">
                {[3, 2, 1, 1, 1, 2, 4, 6, 7, 6, 5, 6, 8, 7, 6, 6, 7, 8, 9, 10, 9, 7, 5, 4].map((h, k) => (
                  <div key={k} className="flex-1 rounded-t-[3px] bg-leaf/25" style={{ height: `${h * 10}%` }} />
                ))}
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {[90, 64, 42].map((w) => (
                  <div key={w} className="h-3 rounded-full bg-leaf/25" style={{ width: `${w}%` }} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-surface/40 p-4">
        <div className="max-w-sm rounded-xl border border-sand bg-surface p-4 text-center shadow-[0_12px_32px_-12px_rgba(15,23,42,.35)]">
          <p className="flex items-center justify-center gap-2 font-bold">
            <Lock className="h-4 w-4 shrink-0 text-leaf" aria-hidden />
            {S.paywall.statsLocked}
          </p>
          <a href="#unlock" className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-leaf px-4 text-sm font-semibold text-white hover:bg-leaf-dark">
            {S.paywall.analyzer.cta}
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={resultsRef} className="scroll-mt-24 space-y-5">
      <div className="grid gap-px overflow-hidden rounded-[20px] border border-sand bg-sand sm:grid-cols-3">
        {[
          [a.messages, nf.format(basic.messages), null],
          [a.words, nf.format(basic.words), null],
          [a.days, nf.format(basic.spanDays), a.since(df.format(basic.first))],
        ].map(([label, value, sub]) => (
          <div key={label} className="bg-surface p-6">
            <p className="text-sm font-medium text-ink/80">{label}</p>
            <p className="mt-1 text-4xl tabular-nums font-display font-extrabold tracking-display">{value}</p>
            {sub && <p className="mt-1 text-sm text-ink/80">{sub}</p>}
          </div>
        ))}
      </div>

      {stats ? (
        renderFull()
      ) : (
        renderLocked()
      )}

      <section className="rounded-[20px] border border-leaf/20 bg-leaf-light p-4 sm:p-6">
        <div className="px-2 pb-5 pt-2">
          <h2 className="text-2xl font-display font-extrabold tracking-display sm:text-3xl">{a.ctaTitle}</h2>
          <p className="mt-2 max-w-[60ch] text-ink/80">{a.ctaText}</p>
        </div>
        <div className="text-ink">
          <ConverterTool key={unlockKey(chat)} locale={locale} preloaded={chat} />
        </div>
      </section>

      <button type="button" onClick={reset} className="text-sm font-medium text-ink/80 underline underline-offset-4 hover:text-ink">
        {a.another}
      </button>
    </div>
  );
}
