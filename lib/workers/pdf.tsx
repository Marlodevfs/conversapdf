/**
 * Builds the PDFs. Runs in the Web Worker (assetBase = the site's origin) or,
 * when no worker is available, on the page (assetBase = "").
 */
import React from 'react';
import { pdf } from '@react-pdf/renderer';
import type { Locale } from '@/config/site';
import { ChatDocument, type ChatDocumentProps } from '@/lib/pdf/ChatDocument';
import { ScreenshotDocument, type PdfShot } from '@/lib/pdf/ScreenshotDocument';
import { fontStackFor, hanHintFor, registerPdfFonts } from '@/lib/pdf/fonts';
import type { ShotEdition } from '@/lib/pdf/ScreenshotDocument';

export type ChatPdfJob = Omit<ChatDocumentProps, 'fonts'>;

export interface ShotsPdfJob {
  locale: Locale;
  edition: ShotEdition;
  title: string | null;
  shots: PdfShot[];
  totalCount: number;
  setSha256: string;
  generatedAt: number;
  preview: boolean;
  /** Other text printed on the pages (labels, dates): their alphabet needs its font too. */
  texts: string[];
}

export async function buildChatPdf(job: ChatPdfJob, assetBase: string): Promise<Blob> {
  registerPdfFonts(assetBase);
  // Alphabets beyond Latin/Cyrillic/Greek (Arabic, Thai, CJK) load their own font, only when present.
  const fonts = fontStackFor(
    (function* () {
      yield job.title ?? '';
      yield* job.authors;
      for (const m of job.messages) {
        yield m.text;
        if (m.author) yield m.author;
      }
    })(),
    { assetBase, han: hanHintFor(job.locale) }
  );
  return pdf(<ChatDocument {...job} fonts={fonts} />).toBlob();
}

export async function buildShotsPdf(job: ShotsPdfJob, assetBase: string): Promise<Blob> {
  registerPdfFonts(assetBase);
  const { texts, ...props } = job;
  const fonts = fontStackFor([job.title ?? '', ...job.shots.map((s) => s.name), ...texts], { assetBase, han: hanHintFor(job.locale) });
  return pdf(<ScreenshotDocument {...props} fonts={fonts} />).toBlob();
}
