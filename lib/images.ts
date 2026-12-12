'use client';

import type { PdfImage } from '@/lib/pdf/ChatDocument';

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;
const MAX_SIDE = 1200;

function mimeOf(name: string): string {
  if (/\.png$/i.test(name)) return 'image/png';
  if (/\.webp$/i.test(name)) return 'image/webp';
  return 'image/jpeg';
}

/**
 * Downscales the photos of the export to JPEGs small enough for a light PDF.
 * Only the photos that are actually referenced by messages are processed,
 * in the Web Worker when the browser can draw there.
 */
export async function preparePhotos(
  media: Record<string, Uint8Array>,
  wanted: string[],
  onProgress?: (done: number, total: number) => void
): Promise<Record<string, PdfImage>> {
  const names = Array.from(new Set(wanted.filter((n) => IMAGE_EXT.test(n) && media[n])));
  if (names.length === 0) return {};
  const { runJob } = await import('./workers/heavy');
  const jobs = names.map((name) => ({ blob: new Blob([media[name] as BlobPart], { type: mimeOf(name) }), maxSide: MAX_SIDE, quality: 0.8 }));
  const images = await runJob('images', jobs, { onProgress });
  const out: Record<string, PdfImage> = {};
  // An unreadable image is left out: the PDF shows the file name instead.
  names.forEach((name, i) => {
    const img = images[i];
    if (img) out[name] = img;
  });
  return out;
}

export function countPhotos(media: Record<string, Uint8Array>, attachments: string[]): number {
  return attachments.filter((a) => IMAGE_EXT.test(a) && media[a]).length;
}
