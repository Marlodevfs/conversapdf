/** Excel and CSV export with SheetJS. Everything happens in the browser. */
import * as XLSX from 'xlsx';
import type { Operation } from './parse';

export interface ExportHeaders {
  date: string;
  label: string;
  debit: string;
  credit: string;
  sheet: string;
}

function sheetFor(ops: Operation[], h: ExportHeaders) {
  const rows = [
    [h.date, h.label, h.debit, h.credit],
    ...ops.map((o) => [o.date, o.label, o.debit ?? '', o.credit ?? '']),
  ];
  const ws = XLSX.utils.aoa_to_sheet(rows);
  // Amounts as real numbers with two decimals, so Excel can add them up.
  ops.forEach((o, i) => {
    for (const [col, v] of [['C', o.debit], ['D', o.credit]] as const) {
      const cell = ws[`${col}${i + 2}`];
      if (cell && v != null) {
        cell.t = 'n';
        cell.v = v;
        cell.z = '#,##0.00';
      }
    }
  });
  ws['!cols'] = [{ wch: 12 }, { wch: 56 }, { wch: 14 }, { wch: 14 }];
  return ws;
}

export function toXlsx(ops: Operation[], h: ExportHeaders): Blob {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, sheetFor(ops, h), h.sheet.slice(0, 31));
  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  return new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/** UTF-8 with BOM and ";" separator: opens directly in Excel in Europe. Amounts use a decimal comma. */
export function toCsv(ops: Operation[], h: ExportHeaders): Blob {
  const ws = sheetFor(ops, h);
  // Write the amounts as text with a decimal comma, as European Excel expects.
  ops.forEach((o, i) => {
    for (const [col, v] of [['C', o.debit], ['D', o.credit]] as const) {
      const cell = ws[`${col}${i + 2}`];
      if (cell && v != null) {
        cell.t = 's';
        cell.v = v.toFixed(2).replace('.', ',');
        delete cell.z;
      }
    }
  });
  // A label starting with = + - @ would be run as a formula by Excel.
  ops.forEach((o, i) => {
    const cell = ws[`B${i + 2}`];
    if (cell && /^[=+\-@]/.test(String(cell.v))) cell.v = `'${cell.v}`;
  });
  const csv = XLSX.utils.sheet_to_csv(ws, { FS: ';', RS: '\r\n', forceQuotes: false });
  return new Blob(['﻿', csv], { type: 'text/csv;charset=utf-8' });
}
