'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, FileSpreadsheet, FileText, Loader2, Lock, Trash2, Upload } from 'lucide-react';
import { siteConfig, type Locale } from '@/config/site';
import { ui } from '@/lib/i18n/ui';
import { intlLocale } from '@/lib/i18n/pdf';
import { statementStrings } from '@/lib/statement/i18n';
import { DEFAULT_OPTIONS, parseStatement, type ColumnMethod, type Operation, type TextItem } from '@/lib/statement/parse';
import { StatementReadError, readPdf } from '@/lib/statement/read-pdf';
import { buyEdition, PAYMENTS_ENABLED, verifyStatementPurchase } from '@/lib/pay-client';
import { readUnlocks, rememberUnlock, sha256Hex } from '@/lib/unlocks';

type Phase = 'idle' | 'reading' | 'ready' | 'working';

/** Rows are edited as text, and read back as numbers on export. */
interface Row {
  id: number;
  date: string;
  label: string;
  debit: string;
  credit: string;
}

const MAX_BYTES = 60 * 1024 * 1024;
/** Rows shown blurred behind the unlock button. */
const TEASER = 4;

const fmt = (n: number | null, locale: Locale) =>
  n == null ? '' : n.toLocaleString(intlLocale[locale], { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** "1 234,56", "1.234,56", "1,234.56", "-12.5" -> number; empty or invalid -> null. */
export function parseAmount(s: string): number | null {
  const t = s.replace(/[\s  €$£]|EUR/gi, '').replace(/^[-+−–]/, '');
  if (!t) return null;
  const last = Math.max(t.lastIndexOf(','), t.lastIndexOf('.'));
  const tail = last >= 0 ? t.slice(last + 1) : '';
  // A single separator followed by exactly 3 digits is a thousands separator.
  const decimal = last >= 0 && !(tail.length === 3 && t.split(/[.,]/).length === 2) ? last : -1;
  const n = decimal >= 0 ? Number(`${t.slice(0, decimal).replace(/[.,]/g, '')}.${t.slice(decimal + 1)}`) : Number(t.replace(/[.,]/g, ''));
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
}

const toRows = (ops: Operation[], locale: Locale): Row[] =>
  ops.map((o, i) => ({ id: i, date: o.date, label: o.label, debit: fmt(o.debit, locale), credit: fmt(o.credit, locale) }));

const toOperations = (rows: Row[]): Operation[] =>
  rows.map((r) => ({ date: r.date.trim(), label: r.label.trim(), debit: parseAmount(r.debit), credit: parseAmount(r.credit) }));

export default function StatementTool({ locale }: { locale: Locale }) {
  const t = statementStrings(locale);
  const u = ui(locale);
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [method, setMethod] = useState<ColumnMethod>('none');
  const [ignored, setIgnored] = useState(0);
  const [fileName, setFileName] = useState('');
  const [sha, setSha] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [tolerance, setTolerance] = useState(DEFAULT_OPTIONS.yTolerance);
  const inputRef = useRef<HTMLInputElement>(null);
  const pages = useRef<TextItem[][]>([]);

  const money = useMemo(() => new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency: siteConfig.prices.currency }), [locale]);

  const free = siteConfig.free.statementRows;
  const isFree = rows.length <= free;
  const owned = isFree || unlocked;
  const visible = owned ? rows : rows.slice(0, free);
  const teaser = owned ? [] : rows.slice(free, free + TEASER);
  const hiddenCount = owned ? 0 : rows.length - free;
  const busy = phase === 'reading' || phase === 'working';

  const totals = useMemo(() => {
    const ops = toOperations(rows);
    return {
      debit: ops.reduce((s, o) => s + (o.debit ?? 0), 0),
      credit: ops.reduce((s, o) => s + (o.credit ?? 0), 0),
    };
  }, [rows]);

  const analyse = useCallback(
    (tol: number) => {
      const result = parseStatement(pages.current, { yTolerance: tol });
      if (result.operations.length === 0) {
        setRows([]);
        setError(t.errors['no-operations']);
        return false;
      }
      setError(null);
      setRows(toRows(result.operations, locale));
      setMethod(result.method);
      setIgnored(result.ignored);
      return true;
    },
    [t, locale]
  );

  const load = useCallback(
    async (file: File) => {
      setError(null);
      setNotice(null);
      if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) return setError(t.errors['not-pdf']);
      if (file.size > MAX_BYTES) return setError(t.errors['too-big']);
      setPhase('reading');
      setProgress('');
      try {
        const data = await file.arrayBuffer();
        const hash = await sha256Hex(data);
        pages.current = await readPdf(data, (d, n) => setProgress(t.reading(d, n)));
        setFileName(file.name.replace(/\.pdf$/i, ''));
        setSha(hash);
        setUnlocked(false);
        if (analyse(tolerance)) {
          setPhase('ready');
          // A statement already paid for on this device is unlocked again.
          const known = PAYMENTS_ENABLED ? readUnlocks()[hash] : null;
          if (known) verifyStatementPurchase(known, hash).then((ok) => ok && setUnlocked(true)).catch(() => {});
        } else setPhase('ready');
      } catch (e) {
        pages.current = [];
        setRows([]);
        setPhase('idle');
        if (e instanceof StatementReadError) setError(e.code === 'password' ? t.errors.password : e.code === 'no-text' ? t.errors['no-text'] : t.errors.unreadable);
        else setError(e instanceof RangeError ? t.errors['too-big'] : t.errors.generic);
      } finally {
        if (inputRef.current) inputRef.current.value = '';
      }
    },
    [t, analyse, tolerance]
  );

  const reset = () => {
    pages.current = [];
    setRows([]);
    setSha('');
    setUnlocked(false);
    setError(null);
    setNotice(null);
    setPhase('idle');
  };

  const edit = (id: number, key: keyof Omit<Row, 'id'>, value: string) => setRows((old) => old.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  const swap = (id: number) => setRows((old) => old.map((r) => (r.id === id ? { ...r, debit: r.credit, credit: r.debit } : r)));
  const remove = (id: number) => setRows((old) => old.filter((r) => r.id !== id));

  /** Makes sure the full export is paid for (or free), then returns true. */
  const ensureUnlocked = async (): Promise<boolean> => {
    if (owned) return true;
    const known = readUnlocks()[sha];
    if (known && (await verifyStatementPurchase(known, sha).catch(() => false))) {
      setUnlocked(true);
      return true;
    }
    const txn = await buyEdition('statement', locale, sha);
    if (!txn) return false;
    rememberUnlock(sha, txn);
    if (!(await verifyStatementPurchase(txn, sha))) {
      setError(u.tool.errors.payment);
      return false;
    }
    setUnlocked(true);
    return true;
  };

  const unlock = async () => {
    setError(null);
    setPhase('working');
    try {
      await ensureUnlocked();
    } catch {
      setError(u.tool.errors.generic);
    }
    setPhase('ready');
  };

  const download = async (kind: 'xlsx' | 'csv') => {
    setError(null);
    setNotice(null);
    setPhase('working');
    try {
      if (!(await ensureUnlocked())) return setPhase('ready');
      const { toXlsx, toCsv } = await import('@/lib/statement/export');
      const headers = { date: t.cols.date, label: t.cols.label, debit: t.cols.debit, credit: t.cols.credit, sheet: t.sheet };
      const ops = toOperations(rows);
      const blob = kind === 'xlsx' ? toXlsx(ops, headers) : toCsv(ops, headers);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileSlug(fileName) || t.fileName}.${kind}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setNotice(t.exported);
    } catch {
      setError(u.tool.errors.generic);
    }
    setPhase('ready');
  };

  const cell = 'w-full rounded bg-transparent px-2 py-1.5 outline-none hover:bg-paper focus:bg-leaf-light focus:ring-2 focus:ring-leaf';
  const num = `${cell} text-right tabular-nums`;

  const toleranceControls = (
    <div className="mt-2 rounded-lg bg-paper p-4">
      <label className="flex flex-wrap items-center gap-3">
        <span className="font-medium">{t.tolerance}</span>
        <input
          type="number"
          min={1}
          max={20}
          step={0.5}
          value={tolerance}
          onChange={(e) => setTolerance(Math.min(20, Math.max(1, Number(e.target.value) || DEFAULT_OPTIONS.yTolerance)))}
          className="w-20 rounded-lg border border-sand bg-surface px-3 py-1.5"
        />
        <button type="button" disabled={busy} onClick={() => analyse(tolerance)} className="rounded-full border border-sand px-4 py-1.5 font-semibold hover:border-leaf disabled:opacity-50">
          {t.reanalyze}
        </button>
      </label>
      <p className="mt-2 max-w-[70ch] text-xs text-ink/80">{t.toleranceHint}</p>
    </div>
  );

  return (
    <div className="rounded-[20px] border border-sand bg-surface p-4 shadow-[0_24px_60px_-28px_rgba(37,84,232,.35)] sm:p-6">
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="sr-only"
        id="statement-input"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) load(f);
        }}
      />

      {rows.length === 0 ? (
        <label
          htmlFor="statement-input"
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) load(f);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-[14px] border-2 border-dashed px-6 py-9 text-center transition-colors sm:py-14 ${
            dragging ? 'border-leaf bg-leaf-light' : 'border-sand bg-paper/50 hover:border-leaf'
          }`}
        >
          {phase === 'reading' ? (
            <>
              <Loader2 className="mb-3 h-8 w-8 animate-spin text-leaf" aria-hidden />
              <span className="font-medium" aria-live="polite">{progress || '…'}</span>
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
              <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-leaf-dark">
                <Lock className="h-3.5 w-3.5" aria-hidden /> {t.dropHint}
              </span>
              <span className="mt-6 rounded-full bg-leaf px-6 py-3 font-semibold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark">{t.choose}</span>
            </>
          )}
        </label>
      ) : (
        <div>
          <div className="mb-1 flex items-center gap-2 text-leaf">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
            <p className="text-lg font-semibold text-ink">{t.detected(rows.length)}</p>
          </div>
          <p className="mb-1 text-sm text-ink/80">{t.totals(money.format(totals.debit), money.format(totals.credit))}</p>
          {t.method[method] && <p className="mb-3 text-sm text-ink/80">{t.method[method]}</p>}
          {(method === 'keywords' || method === 'none') && (
            <p className="mb-3 rounded-lg bg-marker/30 px-4 py-2.5 text-sm font-medium">{t.methodWarn}</p>
          )}
          {ignored > 0 && <p className="mb-3 text-sm text-ink/80">{t.ignoredNote(ignored)}</p>}
          <p className="mb-2 text-sm text-ink/80">{t.editHint}</p>

          <div className="overflow-x-auto rounded-xl border border-sand">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead className="bg-paper text-left text-xs font-semibold uppercase tracking-wide text-ink/80">
                <tr>
                  <th scope="col" className="w-28 px-2 py-2.5">{t.cols.date}</th>
                  <th scope="col" className="px-2 py-2.5">{t.cols.label}</th>
                  <th scope="col" className="w-28 px-2 py-2.5 text-right">{t.cols.debit}</th>
                  <th scope="col" className="w-28 px-2 py-2.5 text-right">{t.cols.credit}</th>
                  <th scope="col" className="w-20 px-1 py-2.5"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((r, i) => (
                  <tr key={r.id} className="border-t border-sand">
                    <td><input aria-label={`${t.cols.date} ${i + 1}`} className={cell} value={r.date} onChange={(e) => edit(r.id, 'date', e.target.value)} disabled={busy} /></td>
                    <td><input aria-label={`${t.cols.label} ${i + 1}`} className={cell} value={r.label} onChange={(e) => edit(r.id, 'label', e.target.value)} disabled={busy} /></td>
                    <td><input aria-label={`${t.cols.debit} ${i + 1}`} inputMode="decimal" className={num} value={r.debit} onChange={(e) => edit(r.id, 'debit', e.target.value)} disabled={busy} /></td>
                    <td><input aria-label={`${t.cols.credit} ${i + 1}`} inputMode="decimal" className={num} value={r.credit} onChange={(e) => edit(r.id, 'credit', e.target.value)} disabled={busy} /></td>
                    <td className="whitespace-nowrap px-1 text-right">
                      <button type="button" aria-label={t.swap} title={t.swap} disabled={busy} onClick={() => swap(r.id)} className="rounded p-2 hover:bg-leaf-light disabled:opacity-30">
                        <ArrowLeftRight className="h-4 w-4" aria-hidden />
                      </button>
                      <button type="button" aria-label={t.remove} title={t.remove} disabled={busy} onClick={() => remove(r.id)} className="rounded p-2 text-red-700 hover:bg-red-50 disabled:opacity-30">
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {hiddenCount > 0 && (
              <div className="relative min-h-[200px] border-t border-sand">
                <table aria-hidden className="pointer-events-none w-full min-w-[640px] select-none border-collapse text-sm blur-[5px]">
                  <tbody>
                    {teaser.map((r) => (
                      <tr key={r.id} className="border-t border-sand first:border-t-0">
                        <td className="w-28 px-4 py-2.5">{r.date}</td>
                        <td className="px-4 py-2.5">{r.label}</td>
                        <td className="w-28 px-4 py-2.5 text-right tabular-nums">{r.debit}</td>
                        <td className="w-28 px-4 py-2.5 text-right tabular-nums">{r.credit}</td>
                        <td className="w-20" />
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-surface/40 to-surface/95 px-4 text-center">
                  <p className="text-lg font-extrabold tracking-tight">{t.hidden(hiddenCount)}</p>
                  <p className="max-w-[44ch] text-xs text-ink/80">{t.hiddenHint}</p>
                  <button
                    type="button"
                    onClick={unlock}
                    disabled={busy || !PAYMENTS_ENABLED}
                    className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-leaf px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50 sm:text-base"
                  >
                    {phase === 'working' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
                    {t.unlock(money.format(siteConfig.prices.statement))}
                  </button>
                </div>
              </div>
            )}
          </div>

          {!PAYMENTS_ENABLED && hiddenCount > 0 && <p className="mt-3 text-sm text-ink/80">{u.tool.paymentsOff}</p>}
          {hiddenCount > 0 && <p className="mt-3 text-xs text-ink/80">{t.freeNote(free)}</p>}

          {owned && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => download('xlsx')}
                disabled={busy || rows.length === 0}
                className="flex items-center justify-center gap-2 rounded-xl bg-leaf px-5 py-3.5 font-bold text-white shadow-[0_12px_24px_-10px_rgba(37,84,232,.7)] hover:bg-leaf-dark disabled:opacity-50"
              >
                <FileSpreadsheet className="h-5 w-5" aria-hidden /> {t.exportXlsx}
              </button>
              <button
                type="button"
                onClick={() => download('csv')}
                disabled={busy || rows.length === 0}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-leaf bg-leaf-light px-5 py-3.5 font-bold text-leaf-dark hover:bg-leaf hover:text-white disabled:opacity-50"
              >
                <FileText className="h-5 w-5" aria-hidden /> {t.exportCsv}
              </button>
            </div>
          )}
          {notice && (
            <p className="mt-3 flex items-center gap-2 rounded-lg bg-leaf-light px-4 py-3 text-sm font-medium text-leaf-dark" aria-live="polite">
              <CheckCircle2 className="h-4 w-4" aria-hidden /> {notice}
            </p>
          )}

          <details className="mt-5 text-sm">
            <summary className="cursor-pointer py-1 font-semibold text-ink/80">{t.advanced}</summary>
            {toleranceControls}
          </details>

          {!busy && (
            <button type="button" onClick={reset} className="mt-4 text-sm text-ink/80 underline">
              {t.another}
            </button>
          )}
        </div>
      )}

      {rows.length === 0 && pages.current.length > 0 && (
        <details open className="mt-4 text-sm">
          <summary className="cursor-pointer py-1 font-semibold text-ink/80">{t.advanced}</summary>
          {toleranceControls}
        </details>
      )}

      <p className="mt-5 flex items-center gap-2 text-xs text-ink/80">
        <Lock className="h-3.5 w-3.5" aria-hidden /> {t.privacy}
      </p>
    </div>
  );
}

function fileSlug(s: string) {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
    .slice(0, 40);
}
