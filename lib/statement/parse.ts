/**
 * Bank statement parser. Pure functions, no DOM and no PDF.js import, so it
 * can be tested in Node (scripts/test-statement.ts) and runs in the browser.
 *
 * Input: the text items of each page with their coordinates (PDF space: x to
 * the right, y upwards). Output: operations with Date, Label, Debit, Credit.
 *
 * Steps: 1. group items into lines (Y tolerance) 2. merge neighbouring items
 * into cells 3. keep the lines that start with a date and carry an amount
 * 4. attach continuation lines to the operation above 5. split amounts into
 * debit / credit (column headers, then sign, then X clusters, then keywords).
 */

export interface TextItem {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Operation {
  date: string;
  label: string;
  debit: number | null;
  credit: number | null;
}

export type ColumnMethod = 'headers' | 'sign' | 'position' | 'keywords' | 'none';

export interface ParseOptions {
  /** Max distance on Y (PDF units, about px) for two items to share a line. */
  yTolerance: number;
}

export interface ParseResult {
  operations: Operation[];
  /** How debit and credit were told apart (shown to the user). */
  method: ColumnMethod;
  /** Lines that looked like operations but had no usable amount, or the opposite. */
  skipped: number;
}

export const DEFAULT_OPTIONS: ParseOptions = { yTolerance: 3 };

// ---------------------------------------------------------------- lines

interface Cell {
  text: string;
  x0: number;
  x1: number;
}

interface Line {
  y: number;
  height: number;
  cells: Cell[];
  page: number;
}

/** Groups the items of one page into lines, top to bottom, cells left to right. */
export function buildLines(items: TextItem[], page: number, tolerance: number): Line[] {
  const real = items.filter((i) => i.str.trim() !== '');
  const sorted = real.slice().sort((a, b) => b.y - a.y || a.x - b.x);
  const groups: { y: number; items: TextItem[] }[] = [];
  for (const it of sorted) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.y - it.y) <= tolerance) {
      g.items.push(it);
      g.y = g.items.reduce((s, x) => s + x.y, 0) / g.items.length;
    } else groups.push({ y: it.y, items: [it] });
  }
  return groups.map((g) => {
    const row = g.items.slice().sort((a, b) => a.x - b.x);
    const height = Math.max(...row.map((r) => r.height || 0), 0) || 10;
    const cells: Cell[] = [];
    for (const it of row) {
      const prev = cells[cells.length - 1];
      const gap = prev ? it.x - prev.x1 : Infinity;
      // Items closer than ~a character belong to the same cell; wider gaps are column breaks.
      const charW = it.str.length ? it.width / it.str.length || height * 0.5 : height * 0.5;
      if (prev && gap < Math.max(charW * 1.6, height * 0.45)) {
        const space = gap > charW * 0.25 && !/\s$/.test(prev.text) && !/^\s/.test(it.str) ? ' ' : '';
        prev.text += space + it.str;
        prev.x1 = Math.max(prev.x1, it.x + it.width);
      } else cells.push({ text: it.str, x0: it.x, x1: it.x + it.width });
    }
    for (const c of cells) c.text = c.text.replace(/\s+/g, ' ').trim();
    return { y: g.y, height, cells: cells.filter((c) => c.text), page };
  });
}

// ---------------------------------------------------------------- tokens

const SEP = '\t'; // cell boundary inside the flattened line

/** A date at the start: DD/MM, DD/MM/YY, DD/MM/YYYY, also with . or - (also 2024-03-05). */
const DATE_START = /^\s*(?:(\d{1,2})[/.\-](\d{1,2})(?:[/.\-](\d{4}|\d{2}))?|(\d{4})-(\d{2})-(\d{2}))(?![\d,]|\.\d)/;

/**
 * An amount has exactly two decimals; thousands are separated by a space,
 * a dot or a comma ("1 234,56", "1.234,56", "1,234.56"). A sign may lead or
 * trail ("-12,50", "12,50-", "+12,50"), a currency may follow, and CR/DB/D/C
 * markers are accepted.
 */
const AMOUNT =
  /(?<![\d.,/\-])([-+−–]\s?)?(\d{1,3}(?:[   .,]\d{3})+|\d+)[.,](\d{2})(?![\d])(\s?(?:€|EUR|eur|\$|£))?(\s?[-+−–](?![\d]))?(?:\s?(CR|DB|C|D)(?![A-Za-z]))?/g;

interface Amount {
  value: number; // absolute
  sign: -1 | 0 | 1;
  x0: number;
  x1: number;
  start: number;
  end: number;
}

interface FlatLine {
  text: string;
  /** x of each character of `text`, interpolated inside a cell. */
  xs: number[];
}

function flatten(line: Line): FlatLine {
  let text = '';
  const xs: number[] = [];
  line.cells.forEach((c, i) => {
    if (i > 0) {
      text += SEP;
      xs.push(c.x0);
    }
    const w = (c.x1 - c.x0) / Math.max(1, c.text.length);
    for (let k = 0; k < c.text.length; k++) xs.push(c.x0 + k * w);
    text += c.text;
  });
  xs.push(line.cells.length ? line.cells[line.cells.length - 1].x1 : 0);
  return { text, xs };
}

function toNumber(intPart: string, dec: string): number {
  return Number(`${intPart.replace(/[   .,]/g, '')}.${dec}`);
}

function findAmounts(f: FlatLine, from: number): Amount[] {
  const out: Amount[] = [];
  AMOUNT.lastIndex = from;
  const text = f.text;
  for (const m of text.matchAll(AMOUNT)) {
    const start = m.index ?? 0;
    if (start < from) continue;
    const end = start + m[0].length;
    let sign: -1 | 0 | 1 = 0;
    const lead = m[1]?.trim();
    const trail = m[5]?.trim();
    const mark = m[6];
    if (lead === '-' || lead === '−' || lead === '–' || trail === '-' || trail === '−' || trail === '–' || mark === 'D' || mark === 'DB') sign = -1;
    else if (lead === '+' || trail === '+' || mark === 'C' || mark === 'CR') sign = 1;
    out.push({
      value: toNumber(m[2], m[3]),
      sign,
      x0: f.xs[start] ?? 0,
      x1: f.xs[Math.min(end, f.xs.length - 1)] ?? f.xs[f.xs.length - 1],
      start,
      end,
    });
  }
  return out;
}

interface Dated {
  date: { d: number; m: number; y: number | null };
  /** Index in the flat text where the label starts (after one or two dates). */
  labelFrom: number;
}

const validDay = (d: number, m: number) => d >= 1 && d <= 31 && m >= 1 && m <= 12;

function readDate(text: string): Dated | null {
  const m = DATE_START.exec(text);
  if (!m) return null;
  let d: number, mo: number, y: number | null;
  if (m[4]) {
    y = Number(m[4]);
    mo = Number(m[5]);
    d = Number(m[6]);
  } else {
    d = Number(m[1]);
    mo = Number(m[2]);
    y = m[3] ? (m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])) : null;
  }
  if (!validDay(d, mo)) return null;
  let labelFrom = m[0].length;
  // Second date (value date): same shape, directly after the first.
  const second = DATE_START.exec(text.slice(labelFrom));
  if (second) {
    const sd = second[1] ? Number(second[1]) : Number(second[6]);
    const sm = second[2] ? Number(second[2]) : Number(second[5]);
    if (validDay(sd, sm)) labelFrom += second[0].length;
  }
  return { date: { d, m: mo, y }, labelFrom };
}

// ---------------------------------------------------------------- filters

const BALANCE_LINE =
  /^(?:(?:ancien|nouveau|solde|total|report|sous[- ]total|nouvel|anc\.|nvx?)\b|(?:balance|brought forward|carried forward|opening|closing|total|subtotal|saldo|totale|riporto|saldo anterior|übertrag|kontostand|summe|gesamt|saldo alt|saldo neu|transport|à reporter|a reportar|a riportare)\b)/i;

const FOOTER_LINE =
  /(?:\bpage\s*\d+|\bpage\s*:?\s*\d+\s*(?:\/|sur|of|de)\s*\d+|\biban\b|\bbic\b|\bswift\b|\bsiren\b|\bsiret\b|\brcs\b|\bcapital\b|www\.|https?:|\bregistered\b|\bagr[ée]ment\b|\bm[ée]diateur\b|\bsoci[ée]t[ée]\s+(?:anonyme|g[ée]n[ée]rale)\b|\bseite\s*\d+|\bp[áa]gina\s*\d+|\bpagina\s*\d+|\bsuite\s+(?:au|page)|\bà suivre\b|\bsuivre\b|\bcontinued\b|\bweiter\b)/i;

const HEADER_WORDS = {
  debit: /^(?:d[ée]bits?|debit|d[ée]bit\s*\(?€|retraits?|sorties?|paid out|money out|withdrawals?|payments?|soll|belastung|lastschrift|cargos?|d[ée]bitos?|addebiti|uscite|saídas?|sa[ií]das?)\b/i,
  credit: /^(?:cr[ée]dits?|credit|versements?|entr[ée]es?|paid in|money in|deposits?|receipts?|haben|gutschrift|abonos?|cr[ée]ditos?|accrediti|entrate|entradas?)\b/i,
  balance: /^(?:solde|balance|saldo|kontostand)\b/i,
};

interface Header {
  debit?: Cell;
  credit?: Cell;
  balance?: Cell;
}

function readHeader(line: Line): Header | null {
  const h: Header = {};
  for (const c of line.cells) {
    if (HEADER_WORDS.debit.test(c.text)) h.debit ??= c;
    else if (HEADER_WORDS.credit.test(c.text)) h.credit ??= c;
    else if (HEADER_WORDS.balance.test(c.text)) h.balance ??= c;
  }
  // A header line has no amount; at least debit and credit must both be there.
  if (!(h.debit && h.credit)) return null;
  if (findAmounts(flatten(line), 0).length) return null;
  return h;
}

const CREDIT_WORDS =
  /\b(?:vir(?:ement)?\s+(?:re[cç]u|de|sepa\s+re[cç]u|instantan[ée]\s+re[cç]u)|re[cç]u|remise|d[ée]p[ôo]t|versement|salaire|paie|remboursement|cr[ée]dit|avoir|int[ée]r[êe]ts?\s+cr|deposit|salary|refund|transfer from|received|gehalt|gutschrift|eingang|ingreso|abono|n[óo]mina|accredito|stipendio|bonifico\s+a\s+vostro|rimborso|dep[óo]sito|sal[áa]rio|reembolso)\b/i;

// ---------------------------------------------------------------- main

interface RawOp {
  d: number;
  m: number;
  y: number | null;
  label: string;
  labelX0: number;
  amounts: Amount[];
  lineY: number;
  lineH: number;
  page: number;
  /** Header of the page this operation sits on. */
  header: Header | null;
}

const clean = (s: string) => s.replace(/\t/g, ' ').replace(/\s+/g, ' ').trim();

export function parseStatement(pages: TextItem[][], opts: ParseOptions = DEFAULT_OPTIONS): ParseResult {
  const raws: RawOp[] = [];
  let skipped = 0;
  const yearVotes = new Map<number, number>();
  let lastHeader: Header | null = null;

  pages.forEach((items, pageIndex) => {
    const lines = buildLines(items, pageIndex, opts.yTolerance);
    let current: RawOp | null = null;
    let pageHeader: Header | null = null;

    for (const line of lines) {
      const flat = flatten(line);
      const header = readHeader(line);
      if (header) {
        pageHeader = header;
        lastHeader = header;
        current = null;
        continue;
      }
      // Full dates anywhere in the page (statement period) tell the year.
      for (const m of flat.text.matchAll(/(?<!\d)(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})(?!\d)/g)) {
        if (validDay(Number(m[1]), Number(m[2]))) yearVotes.set(Number(m[3]), (yearVotes.get(Number(m[3])) || 0) + 1);
      }

      const dated = readDate(flat.text);
      const firstCell = line.cells[0];

      if (dated) {
        const rest = flat.text.slice(dated.labelFrom);
        const labelOnly = clean(rest.replace(AMOUNT, ' '));
        if (BALANCE_LINE.test(labelOnly)) {
          current = null;
          continue;
        }
        const amounts = findAmounts(flat, dated.labelFrom);
        const labelStartX = flat.xs[Math.min(dated.labelFrom + (rest.length - rest.trimStart().length), flat.xs.length - 1)] ?? firstCell.x0;
        // The label is everything that is not an amount.
        let label = rest;
        for (const a of amounts.slice().sort((p, q) => q.start - p.start)) {
          label = label.slice(0, a.start - dated.labelFrom) + SEP + label.slice(a.end - dated.labelFrom);
        }
        current = {
          d: dated.date.d,
          m: dated.date.m,
          y: dated.date.y,
          label: clean(label),
          labelX0: labelStartX,
          amounts,
          lineY: line.y,
          lineH: line.height,
          page: pageIndex,
          header: pageHeader ?? lastHeader,
        };
        raws.push(current);
        continue;
      }

      // Not a dated line: maybe the continuation of the operation above.
      if (!current) continue;
      const text = clean(flat.text);
      const gap = current.lineY - line.y;
      const leftOk = firstCell.x0 >= current.labelX0 - Math.max(6, current.lineH * 0.8);
      if (BALANCE_LINE.test(text) || FOOTER_LINE.test(text) || gap > Math.max(current.lineH * 2.6, 22) || !leftOk) {
        current = null;
        continue;
      }
      const amounts = findAmounts(flat, 0);
      if (current.amounts.length === 0 && amounts.length) {
        // The amount sits on the line below the date and label.
        current.amounts = amounts;
        let label = flat.text;
        for (const a of amounts.slice().sort((p, q) => q.start - p.start)) label = label.slice(0, a.start) + SEP + label.slice(a.end);
        current.label = clean(`${current.label} ${label}`);
      } else if (amounts.length === 0) {
        current.label = clean(`${current.label} ${text}`);
      } else {
        // An amount on a continuation line is a total or a subtotal, not a label.
        current = null;
        continue;
      }
      current.lineY = line.y;
      current.lineH = line.height;
    }
  });

  const kept = raws.filter((r) => {
    const ok = r.amounts.length > 0 && r.label.length > 0;
    if (!ok) skipped++;
    return ok;
  });

  const { operations, method } = splitColumns(kept);
  return { operations: withYears(operations, yearVotes), method, skipped };
}

// ---------------------------------------------------------------- columns

interface Split {
  raw: RawOp;
  label: string;
  debit: number | null;
  credit: number | null;
}

function splitColumns(ops: RawOp[]): { operations: Split[]; method: ColumnMethod } {
  // Balance column without a header: every operation line has an amount plus a running balance.
  const headered = ops.some((o) => o.header?.debit && o.header?.credit);
  let amountsOf = (o: RawOp) => o.amounts;
  if (!headered) {
    const withTwo = ops.filter((o) => o.amounts.length >= 2).length;
    if (ops.length > 0 && withTwo / ops.length >= 0.7) amountsOf = (o) => o.amounts.slice(0, -1);
  }

  const out: Split[] = [];
  let method: ColumnMethod = 'none';
  const note = (m: ColumnMethod) => {
    const order: ColumnMethod[] = ['none', 'keywords', 'position', 'sign', 'headers'];
    if (order.indexOf(m) > order.indexOf(method)) method = m;
  };

  // Right edges of unsigned amounts, to find two columns when there is no header.
  const edges = ops.flatMap((o) => amountsOf(o).filter((a) => a.sign === 0).map((a) => a.x1));
  const split = headered ? null : twoClusters(edges);

  for (const o of ops) {
    const list = amountsOf(o);
    if (list.length === 0) continue;
    let debit = 0;
    let credit = 0;
    let hasDebit = false;
    let hasCredit = false;
    const put = (side: 'd' | 'c', v: number) => {
      if (side === 'd') {
        debit += v;
        hasDebit = true;
      } else {
        credit += v;
        hasCredit = true;
      }
    };
    for (const a of list) {
      const h = o.header;
      if (h?.debit && h?.credit) {
        const dx = center(h.debit);
        const cx = center(h.credit);
        const bx = h.balance ? center(h.balance) : null;
        const ax = (a.x0 + a.x1) / 2;
        const dd = Math.abs(ax - dx);
        const dc = Math.abs(ax - cx);
        const db = bx == null ? Infinity : Math.abs(ax - bx);
        if (db < dd && db < dc) continue; // running balance
        put(dd <= dc ? 'd' : 'c', a.value);
        note('headers');
      } else if (a.sign !== 0) {
        put(a.sign < 0 ? 'd' : 'c', a.value);
        note('sign');
      } else if (split) {
        put(a.x1 < split ? 'd' : 'c', a.value);
        note('position');
      } else {
        put(CREDIT_WORDS.test(o.label) ? 'c' : 'd', a.value);
        note('keywords');
      }
    }
    if (hasDebit || hasCredit) {
      out.push({ raw: o, label: o.label, debit: hasDebit ? round(debit) : null, credit: hasCredit ? round(credit) : null });
    }
  }
  return { operations: out, method };
}

const center = (c: Cell) => (c.x0 + c.x1) / 2;
const round = (n: number) => Math.round(n * 100) / 100;

/** Splits right edges into two groups if there is a clear gap; returns the boundary. */
function twoClusters(xs: number[]): number | null {
  if (xs.length < 4) return null;
  const s = xs.slice().sort((a, b) => a - b);
  let best = -1;
  let at = 0;
  for (let i = 1; i < s.length; i++) {
    const g = s[i] - s[i - 1];
    if (g > best) {
      best = g;
      at = i;
    }
  }
  const span = s[s.length - 1] - s[0];
  // The gap must be wide and both sides must be populated.
  if (span < 40 || best < span * 0.4 || at < 2 || s.length - at < 2) return null;
  return (s[at] + s[at - 1]) / 2;
}

// ---------------------------------------------------------------- dates

const pad = (n: number) => String(n).padStart(2, '0');

function withYears(ops: Split[], votes: Map<number, number>): Operation[] {
  const years = Array.from(votes.entries()).sort((a, b) => b[1] - a[1]);
  const modal = years[0]?.[0] ?? null;
  const [first, second] = years.length >= 2 ? [Math.min(years[0][0], years[1][0]), Math.max(years[0][0], years[1][0])] : [modal, modal];

  // A statement over New Year: the month drops (12 -> 01) once, dates have no year.
  const wrapAt = ops.findIndex((o, i) => i > 0 && ops[i - 1].raw.m - o.raw.m >= 6 && o.raw.y == null);
  const crosses = wrapAt > 0 && first != null && second === first + 1;

  return ops.map((o, i) => {
    let y = o.raw.y;
    if (y == null && modal != null) y = crosses ? (i < wrapAt ? first : second) : modal;
    const date = y != null ? `${pad(o.raw.d)}/${pad(o.raw.m)}/${y}` : `${pad(o.raw.d)}/${pad(o.raw.m)}`;
    return { date, label: o.label, debit: o.debit, credit: o.credit };
  });
}
