'use client';

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Search } from 'lucide-react';
import type { Locale } from '@/config/site';
import { intlLocale } from '@/lib/i18n/intl';
import type { ViewerStrings } from '@/lib/i18n/viewer';
import type { LoadedChat } from '@/lib/whatsapp/load';
import type { ChatMessage } from '@/lib/whatsapp/parse';
import { indexOfDay, mediaType, searchMessages } from '@/lib/viewer';

/** Messages added at a time: a chat of 100,000 messages must not be drawn at once. */
const STEP = 120;
const NAME_COLORS = ['#155741', '#8a3b12', '#1f4e8c', '#7a2a6b', '#6a5a00', '#a02c2c', '#2b6470', '#4b3f9e'];
const dayOf = (t: number) => Math.floor(t / 86_400_000);
const isoDay = (t: number) => new Date(t).toISOString().slice(0, 10);

/** A file of the export, shown or played in the page. It never leaves the browser. */
function Media({ name, bytes, missing }: { name: string; bytes?: Uint8Array; missing: string }) {
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  const type = mediaType(name);
  const mime = type?.mime;
  useEffect(() => {
    if (!bytes || !mime) return;
    const u = URL.createObjectURL(new Blob([bytes as BlobPart], { type: mime }));
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [bytes, mime]);
  if (!bytes || !type || failed) {
    return (
      <span className="flex items-start gap-1.5 text-[13px] italic text-sheet-muted">
        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>{bytes ? name : `${missing}: ${name}`}</span>
      </span>
    );
  }
  if (!url) return <span className="block h-40 w-56 max-w-full bg-sheet-line/50" />;
  const fail = () => setFailed(true); // a format this browser cannot read: its name instead
  if (type.kind === 'image') return <img src={url} alt={name} onError={fail} className="block max-h-80 min-h-10 w-auto max-w-full rounded-[4px]" />;
  if (type.kind === 'audio') return <audio src={url} controls preload="metadata" onError={fail} className="block w-64 max-w-full" />;
  return <video src={url} controls preload="metadata" playsInline onError={fail} className="block max-h-80 max-w-full rounded-[4px]" />;
}

const Row = memo(function Row({ m, i, day, mine, name, color, time, hit, bytes, s }: {
  m: ChatMessage;
  i: number;
  /** The date, written above the first message of a day. */
  day: string | null;
  mine: boolean;
  name: string | null;
  color: string;
  time: string;
  hit: boolean;
  bytes?: Uint8Array;
  s: ViewerStrings;
}) {
  return (
    <div data-i={i} className="flex flex-col">
      {day && <div className="my-3 self-center rounded-[999px] bg-[#e9e3d3] px-3 py-1 text-center text-xs text-sheet-muted">{day}</div>}
      {m.author === null ? (
        <p className={`mx-auto my-1 max-w-[90%] whitespace-pre-line text-center text-xs text-sheet-muted ${hit ? 'marker' : ''}`}>{m.text}</p>
      ) : (
        <div className={`my-1 max-w-[86%] rounded-[10px] border px-3 py-2 sm:max-w-[75%] ${mine ? 'self-end border-transparent bg-sheet-tint' : 'self-start border-sheet-line bg-white'} ${hit ? 'outline outline-2 outline-ink' : ''}`}>
          {name && <p className="mb-0.5 text-[13px] font-bold" style={{ color }}>{name}</p>}
          {m.deleted && <p className="italic text-sheet-muted">{s.deleted}</p>}
          {m.attachment && <Media name={m.attachment} bytes={bytes} missing={s.missing} />}
          {m.mediaOmitted && <p className="text-[13px] italic text-sheet-muted">{s.missing}</p>}
          {m.text && <p dir="auto" className="whitespace-pre-line [overflow-wrap:anywhere]">{m.text}</p>}
          <p className="mt-0.5 text-end text-[11px] tabular-nums text-sheet-muted">{time}</p>
        </div>
      )}
    </div>
  );
});

/** Reads the export as a conversation: photos and voice notes in place, search, and a jump to any date. */
export default function ChatViewer({ locale, chat, me, onMe, strings: s }: {
  locale: Locale;
  chat: LoadedChat;
  me: string;
  onMe: (name: string) => void;
  strings: ViewerStrings;
}) {
  const { messages, authors, media } = chat;
  const box = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ start: 0, end: STEP });
  /** The message to bring into view once drawn. */
  const target = useRef<number | null>(null);
  /** Height left below the view before older messages were added above it. */
  const keep = useRef<number | null>(null);
  const [query, setQuery] = useState('');
  const [asked, setAsked] = useState('');
  const [at, setAt] = useState(0);

  // Typing stays smooth on a long chat: the search runs once the visitor pauses.
  useEffect(() => {
    const t = setTimeout(() => setAsked(query), 200);
    return () => clearTimeout(t);
  }, [query]);
  const hits = useMemo(() => searchMessages(messages, asked), [messages, asked]);
  const current = hits.length ? hits[Math.min(at, hits.length - 1)] : -1;

  const show = (i: number) => {
    target.current = i;
    setRange({ start: Math.max(0, i - STEP / 2), end: Math.min(messages.length, i + STEP) });
  };
  useEffect(() => setAt(0), [hits]);
  useEffect(() => {
    if (current >= 0) show(current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    if (target.current !== null) {
      const row = el.querySelector<HTMLElement>(`[data-i="${target.current}"]`);
      // Only the conversation scrolls, not the page around it.
      if (row) el.scrollTop += row.getBoundingClientRect().top - el.getBoundingClientRect().top - 24;
      target.current = null;
    } else if (keep.current !== null) {
      el.scrollTop = el.scrollHeight - keep.current;
    }
    keep.current = null;
  }, [range]);

  const onScroll = () => {
    const el = box.current;
    if (!el || keep.current !== null) return;
    if (el.scrollTop < 300 && range.start > 0) {
      keep.current = el.scrollHeight - el.scrollTop;
      setRange((r) => ({ ...r, start: Math.max(0, r.start - STEP) }));
    } else if (el.scrollHeight - el.scrollTop - el.clientHeight < 800 && range.end < messages.length) {
      setRange((r) => ({ ...r, end: Math.min(messages.length, r.end + STEP) }));
    }
  };

  const dayFmt = useMemo(() => new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'full' }), [locale]);
  const timeFmt = useMemo(() => new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', timeStyle: 'short' }), [locale]);
  const nf = useMemo(() => new Intl.NumberFormat(intlLocale[locale]), [locale]);
  const colors = useMemo(() => new Map(authors.map((a, i) => [a, NAME_COLORS[i % NAME_COLORS.length]])), [authors]);
  const move = (by: number) => setAt((n) => (Math.min(n, hits.length - 1) + by + hits.length) % hits.length);
  const field = 'min-h-11 min-w-0 border border-ink/40 bg-surface px-3 text-base';

  return (
    <section aria-label={s.title} className="mb-5">
      <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <label className={`${field} flex items-center gap-2 focus-within:outline focus-within:outline-2 focus-within:outline-ink`}>
            <Search className="h-4 w-4 shrink-0" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' || !hits.length) return;
                e.preventDefault();
                move(e.shiftKey ? -1 : 1);
              }}
              placeholder={s.search}
              aria-label={s.search}
              className="w-full min-w-0 bg-transparent py-2 !outline-none placeholder:text-ink/70"
            />
          </label>
        </div>
        <label className="min-w-0 text-sm">
          <span className="mb-1 block text-ink/80">{s.goTo}</span>
          <input
            type="date"
            min={isoDay(messages[0].time)}
            max={isoDay(messages[messages.length - 1].time)}
            onChange={(e) => e.target.value && show(indexOfDay(messages, e.target.value))}
            className={`${field} w-full`}
          />
        </label>
        <label className="min-w-0 text-sm">
          <span className="mb-1 block text-ink/80">{s.me}</span>
          <select value={me} onChange={(e) => onMe(e.target.value)} className={`${field} w-full sm:max-w-[12rem]`}>
            <option value="">{s.noMe}</option>
            {authors.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      </div>
      <div role="status" className={asked.trim() ? 'mb-2 flex items-center gap-1 text-sm' : 'sr-only'}>
        {asked.trim() && (
          <>
            <span className="me-auto font-semibold">
              {hits.length ? s.found.replace('{n}', nf.format(Math.min(at, hits.length - 1) + 1)).replace('{total}', nf.format(hits.length)) : s.none}
            </span>
            {hits.length > 1 && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label={s.prev} className="flex h-11 w-11 items-center justify-center border border-ink/40 hover:bg-paper">
                  <ChevronUp className="h-5 w-5" aria-hidden />
                </button>
                <button type="button" onClick={() => move(1)} aria-label={s.next} className="flex h-11 w-11 items-center justify-center border border-ink/40 hover:bg-paper">
                  <ChevronDown className="h-5 w-5" aria-hidden />
                </button>
              </>
            )}
          </>
        )}
      </div>
      <div
        ref={box}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-label={s.title}
        className="relative h-[70vh] max-h-[720px] min-h-[320px] overflow-y-auto overscroll-contain border-2 border-ink bg-sheet px-3 py-2 font-doc text-[15px] leading-snug text-sheet-ink [overflow-anchor:none] sm:px-5"
      >
        {messages.slice(range.start, range.end).map((m, k) => {
          const i = range.start + k;
          const before = messages[i - 1];
          const newDay = !before || dayOf(before.time) !== dayOf(m.time);
          const mine = m.author !== null && m.author === me;
          return (
            <Row
              key={i}
              m={m}
              i={i}
              day={newDay ? dayFmt.format(m.time) : null}
              mine={mine}
              name={!mine && m.author && (newDay || before?.author !== m.author) ? m.author : null}
              color={colors.get(m.author ?? '') ?? NAME_COLORS[0]}
              time={timeFmt.format(m.time)}
              hit={i === current}
              bytes={m.attachment ? media[m.attachment] : undefined}
              s={s}
            />
          );
        })}
      </div>
      <p className="mt-4 font-semibold">{s.keep}</p>
    </section>
  );
}
