'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import type { Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { intlLocale } from '@/lib/i18n/intl';
import type { PdfStrings } from '@/lib/i18n/pdf';
import type { PdfImage } from '@/lib/pdf/ChatDocument';
import type { ChatMessage } from '@/lib/whatsapp/parse';
import { preparePhotos } from '@/lib/images';

/**
 * What the payment adds, drawn with the visitor's own chat: the summary page of the evidence edition
 * and their first photo at its place. Made in the page from what is already in memory: one photo is
 * resized, whatever the length of the chat, and nothing is sent anywhere. Names and texts arrive
 * already masked when the visitor hides the phone numbers.
 */
export default function PaidPreview({
  locale,
  title,
  authors,
  sourceName,
  sha256,
  range,
  count,
  photo,
  media,
  onOpen,
  disabled,
}: {
  locale: Locale;
  title: string;
  authors: string[];
  sourceName: string;
  sha256: string;
  range: string;
  /** Entries in the PDF, already formatted. */
  count: string;
  /** The message with the first photo; null when the photos are not part of what is sold. `file` is its real name. */
  photo: { message: ChatMessage; file: string } | null;
  media: Record<string, Uint8Array>;
  /** Opens the watermarked PDF; no button without it. */
  onOpen?: () => void;
  disabled?: boolean;
}) {
  const c = useStrings().checkout;
  const [p, setP] = useState<PdfStrings | null>(null);
  const [img, setImg] = useState<PdfImage | null>(null);
  const file = photo?.file;

  useEffect(() => {
    let live = true;
    import('@/lib/i18n/pdf').then((m) => live && setP(m.pdfStrings(locale)));
    return () => {
      live = false;
    };
  }, [locale]);

  useEffect(() => {
    setImg(null);
    if (!file) return;
    let live = true;
    preparePhotos(media, [file])
      .then((x) => live && setImg(x[file] ?? null))
      .catch(() => {}); // unreadable photo: the summary page alone
    return () => {
      live = false;
    };
  }, [file, media]);

  if (!p) return null;

  const mark = (
    <span aria-hidden className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden">
      <span className="-rotate-[24deg] whitespace-nowrap text-4xl font-bold text-[#155741] opacity-[.14]">{p.previewWatermark}</span>
    </span>
  );
  const sheet = 'relative min-w-0 overflow-hidden rounded-[6px] bg-sheet p-4 font-doc text-sheet-ink shadow-[0_1px_0_rgba(15,23,42,.04),0_18px_40px_-22px_rgba(15,23,42,.35)]';
  const rows: [string, string, string][] = [
    [p.participants, authors.join(', '), 'line-clamp-3'],
    [p.period, range, ''],
    [p.messages, count, ''],
    [p.sourceFile, sourceName, 'line-clamp-2 break-all'],
    [p.fileFingerprint, sha256, 'break-all text-[10px]'],
  ];

  return (
    <section aria-label={c.paidTitle} className="mb-4 rounded-xl border border-sand bg-paper/60 p-3 sm:p-4">
      <p className="mb-3 text-sm font-bold">{c.paidTitle}</p>
      <div className={`grid gap-3 ${img ? 'sm:grid-cols-2' : ''}`}>
        <div className={sheet}>
          <p className="text-base font-bold leading-tight">{p.proofTitle}</p>
          <p className="mt-0.5 line-clamp-2 text-[12px] text-sheet-muted">{title}</p>
          <dl className="mt-3 space-y-1.5 text-[11.5px] leading-snug">
            {rows.map(([k, v, cls]) => (
              <div key={k}>
                <dt className="text-[10.5px] text-sheet-muted">{k}</dt>
                <dd className={cls}>{v}</dd>
              </div>
            ))}
          </dl>
          {mark}
        </div>
        {img && photo && (
          <div className={sheet}>
            <p className="mb-2 text-[10.5px] font-semibold text-sheet-muted">{c.photo}</p>
            <div className="w-fit max-w-full rounded-[10px] border border-sheet-line px-3 py-2 text-[13px] leading-snug">
              <p className="mb-1 truncate text-[11px] font-bold text-[#155741]">{photo.message.author}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} width={img.width} height={img.height} alt="" className="h-auto max-h-56 w-auto max-w-full rounded" />
              {photo.message.text && <p className="mt-1 line-clamp-3 whitespace-pre-line [overflow-wrap:anywhere]">{photo.message.text}</p>}
              <p className="mt-0.5 text-end text-[10.5px] text-sheet-muted">
                {new Intl.DateTimeFormat(intlLocale[locale], { timeZone: 'UTC', dateStyle: 'medium', timeStyle: 'short' }).format(photo.message.time)}
              </p>
            </div>
            {mark}
          </div>
        )}
      </div>
      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          disabled={disabled}
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-leaf bg-surface px-3 py-2 text-sm font-semibold text-leaf hover:bg-leaf-light disabled:opacity-50"
        >
          <Eye className="h-4 w-4" aria-hidden />
          {c.open}
        </button>
      )}
    </section>
  );
}
