import React from 'react';
import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { Locale } from '@/config/site';
import { intlLocale, pdfStrings } from '@/lib/i18n/pdf';
import { screenStrings } from '@/lib/screens/i18n';
import type { PdfImage } from './ChatDocument';
import { shapeArabic } from './scripts';

export type ShotEdition = 'text' | 'proof';

export interface PdfShot {
  name: string;
  /** File date (lastModified), ms. */
  date: number;
  size: number;
  /** SHA-256 of the original file, hex. */
  sha256: string;
  img: PdfImage;
}

export interface ScreenshotDocumentProps {
  locale: Locale;
  edition: ShotEdition;
  title: string | null;
  shots: PdfShot[];
  /** Fingerprint of the whole set (also what a purchase is tied to). */
  setSha256: string;
  generatedAt: number;
  /** Watermarked preview: only the first screenshots. */
  preview?: boolean;
  /** Number of screenshots in the set, when only some are passed (preview). */
  totalCount?: number;
  /** Font stack from fontStackFor(); Noto Sans alone when omitted. */
  fonts?: string[];
}

const PREVIEW_SHOTS = 2;
const CONTENT_W = 595.28 - 2 * 42;
const CONTENT_H = 841.89 - 2 * 54;
const CAPTION_H = 34;
const GAP = 16;
/** Phone screenshots are tall: two fit side by side on a portrait page. */
const isTall = (img: PdfImage) => img.height / img.width >= 1.4;

const s = StyleSheet.create({
  page: { fontFamily: 'Noto', fontSize: 10, color: '#1f2a24', backgroundColor: '#ffffff', paddingTop: 54, paddingBottom: 54, paddingHorizontal: 42 },
  header: {
    position: 'absolute',
    top: 22,
    left: 42,
    right: 42,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 8,
    color: '#6b7280',
    borderBottomWidth: 0.5,
    borderBottomColor: '#dbe3f0',
    paddingBottom: 4,
  },
  footer: { position: 'absolute', bottom: 22, left: 42, right: 42, flexDirection: 'row', justifyContent: 'space-between', fontSize: 8, color: '#6b7280' },
  row: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start' },
  cell: { alignItems: 'center' },
  shot: { borderWidth: 0.5, borderColor: '#cbd5e1' },
  caption: { marginTop: 5, fontSize: 8, color: '#4b5563', textAlign: 'center' },
  hashSmall: { fontSize: 6.5, color: '#6b7280', textAlign: 'center', marginTop: 1 },
  watermark: { position: 'absolute', left: -60, right: -60, textAlign: 'center', fontSize: 56, fontWeight: 'bold', color: '#2554e8', opacity: 0.16, transform: 'rotate(-28deg)' },
  previewEnd: { marginTop: 18, padding: 10, borderRadius: 6, backgroundColor: '#2554e8', color: '#ffffff', textAlign: 'center', fontWeight: 'bold' },
  coverTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  coverSubtitle: { fontSize: 12, color: '#4b5563', marginBottom: 24 },
  infoRow: { flexDirection: 'row', marginBottom: 8 },
  label: { width: 175, paddingRight: 8, color: '#6b7280', fontSize: 9.5 },
  value: { flex: 1, fontSize: 9.5 },
  hash: { fontSize: 8.5, letterSpacing: 0.3 },
  note: { marginTop: 24, padding: 12, borderWidth: 0.5, borderColor: '#dbe3f0', borderRadius: 6, fontSize: 8.5, lineHeight: 1.5, color: '#4b5563' },
  annexTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 12 },
  annexRow: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: '#e5e7eb', paddingVertical: 5 },
  annexHead: { fontWeight: 'bold', color: '#4b5563' },
  cNum: { width: 26, fontSize: 8 },
  cName: { width: 130, fontSize: 8, paddingRight: 6 },
  cDate: { width: 92, fontSize: 8, paddingRight: 6 },
  cHash: { flex: 1, fontSize: 7, letterSpacing: 0.2 },
});

function fit(img: PdfImage, maxW: number, maxH: number) {
  const r = Math.min(maxW / img.width, maxH / img.height, 1.5);
  return { width: img.width * r, height: img.height * r };
}

function formatBytes(n: number): string {
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function ScreenshotDocument(props: ScreenshotDocumentProps) {
  const { locale, edition, preview } = props;
  const t = screenStrings(locale);
  const p = pdfStrings(locale);
  const fonts = props.fonts ?? ['Noto'];
  const pageFont = { fontFamily: fonts.length === 1 ? fonts[0] : fonts };
  const tag = intlLocale[locale];
  const dateFmt = new Intl.DateTimeFormat(tag, { dateStyle: 'medium', timeStyle: 'short' });
  const dayFmt = new Intl.DateTimeFormat(tag, { dateStyle: 'medium' });
  const longFmt = new Intl.DateTimeFormat(tag, { dateStyle: 'long', timeStyle: 'short' });
  const proof = edition === 'proof';
  const total = props.totalCount ?? props.shots.length;
  const shown = preview ? props.shots.slice(0, PREVIEW_SHOTS) : props.shots;
  const title = props.title?.trim() || t.pdfTitle;
  const dates = props.shots.map((x) => x.date).filter((d) => d > 0);
  const period = dates.length ? `${dayFmt.format(Math.min(...dates))} – ${dayFmt.format(Math.max(...dates))}` : '';

  // Group into pages: two tall screenshots side by side, anything else alone.
  const pages: { shot: PdfShot; index: number }[][] = [];
  for (let i = 0; i < shown.length; i++) {
    const cur = { shot: shown[i], index: i };
    const next = shown[i + 1];
    if (isTall(cur.shot.img) && next && isTall(next.img)) {
      pages.push([cur, { shot: next, index: i + 1 }]);
      i++;
    } else pages.push([cur]);
  }

  const chrome = (
    <>
      <View style={s.header} fixed>
        <Text>{shapeArabic(title)}</Text>
        <Text>{t.pdfTitle}</Text>
      </View>
      <View style={s.footer} fixed>
        <Text>conversapdf.com</Text>
        <Text render={({ pageNumber, totalPages }) => p.page(pageNumber, totalPages)} />
      </View>
    </>
  );
  const watermark = preview
    ? [150, 400, 650].map((top) => (
        <Text key={top} style={[s.watermark, { top }]} fixed>
          {`${p.previewWatermark} · conversapdf.com`}
        </Text>
      ))
    : null;

  return (
    <Document title={title} author="ConversaPDF" creator="conversapdf.com" producer="conversapdf.com">
      {proof && (
        <Page size="A4" style={[s.page, pageFont]}>
          {chrome}
          <Text style={s.coverTitle}>{p.proofTitle}</Text>
          <Text style={s.coverSubtitle}>{shapeArabic(title)}</Text>
          <View style={s.infoRow}>
            <Text style={s.label}>{t.captures}</Text>
            <Text style={s.value}>{total.toLocaleString(tag)}</Text>
          </View>
          {period && (
            <View style={s.infoRow}>
              <Text style={s.label}>{t.fileDate}</Text>
              <Text style={s.value}>{period}</Text>
            </View>
          )}
          <View style={s.infoRow}>
            <Text style={s.label}>{t.setFingerprint}</Text>
            <Text style={[s.value, s.hash]}>{props.setSha256}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>{p.generatedOn}</Text>
            <Text style={s.value}>{longFmt.format(props.generatedAt)}</Text>
          </View>
          <Text style={s.note}>{t.proofNote}</Text>
          {watermark}
        </Page>
      )}

      {pages.map((group, gi) => {
        const pair = group.length === 2;
        const maxW = pair ? (CONTENT_W - GAP) / 2 : CONTENT_W;
        const maxH = CONTENT_H - CAPTION_H - (proof ? 10 : 0);
        return (
          <Page key={gi} size="A4" style={[s.page, pageFont]}>
            {chrome}
            <View style={s.row}>
              {group.map(({ shot, index }, k) => (
                <View key={index} style={[s.cell, { width: maxW, marginLeft: k === 1 ? GAP : 0 }]}>
                  <Image src={shot.img.src} style={[s.shot, fit(shot.img, maxW, maxH)]} />
                  <Text style={s.caption}>
                    {t.capture(index + 1, total)}
                    {shot.date > 0 ? ` · ${dateFmt.format(shot.date)}` : ''}
                  </Text>
                  {proof && <Text style={s.hashSmall}>{`SHA-256 ${shot.sha256.slice(0, 32)}\n${shot.sha256.slice(32)}`}</Text>}
                </View>
              ))}
            </View>
            {preview && gi === pages.length - 1 && total > shown.length && <Text style={s.previewEnd}>{p.previewEnd}</Text>}
            {watermark}
          </Page>
        );
      })}

      {proof && !preview && (
        <Page size="A4" style={[s.page, pageFont]} wrap>
          {chrome}
          <Text style={s.annexTitle}>{t.annex}</Text>
          <View style={[s.annexRow, s.annexHead]} fixed>
            <Text style={s.cNum}>#</Text>
            <Text style={s.cName}>{t.fileName}</Text>
            <Text style={s.cDate}>{t.fileDate}</Text>
            <Text style={s.cHash}>{t.fingerprint}</Text>
          </View>
          {props.shots.map((x, i) => (
            <View key={i} style={s.annexRow} wrap={false}>
              <Text style={s.cNum}>{i + 1}</Text>
              <Text style={s.cName}>
                {x.name} ({formatBytes(x.size)})
              </Text>
              <Text style={s.cDate}>{x.date > 0 ? dateFmt.format(x.date) : '–'}</Text>
              <Text style={s.cHash}>{x.sha256}</Text>
            </View>
          ))}
        </Page>
      )}
    </Document>
  );
}
