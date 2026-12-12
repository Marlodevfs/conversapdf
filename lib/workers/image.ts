import type { PdfImage } from '@/lib/pdf/ChatDocument';

export interface ImageJob {
  /** The picture itself: a File or Blob is passed to the worker without copying its bytes. */
  blob: Blob;
  maxSide: number;
  quality: number;
  /** Drawn from a tiny copy so nothing can be read (blurred preview pages). */
  blur?: boolean;
}

type Canvas = HTMLCanvasElement | OffscreenCanvas;
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

const hasDom = () => typeof document !== 'undefined';

function makeCanvas(width: number, height: number): Canvas {
  if (hasDom()) {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    return c;
  }
  return new OffscreenCanvas(width, height);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

async function toJpegDataUrl(canvas: Canvas, quality: number): Promise<string> {
  if ('toDataURL' in canvas) return canvas.toDataURL('image/jpeg', quality);
  return blobToDataUrl(await canvas.convertToBlob({ type: 'image/jpeg', quality }));
}

/** Whether pictures can be redrawn here: always on a page, only with OffscreenCanvas in a worker. */
export const canDrawImages = () => hasDom() || (typeof OffscreenCanvas !== 'undefined' && typeof createImageBitmap !== 'undefined');

/** Re-encodes a picture as a JPEG no wider or taller than `maxSide`, on a white background. */
export async function resizeImage({ blob, maxSide, quality, blur }: ImageJob): Promise<PdfImage> {
  const bitmap = await createImageBitmap(blob);
  try {
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = makeCanvas(width, height);
    const ctx = canvas.getContext('2d') as Ctx;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    if (blur) {
      // Scaling a ~24px wide copy back up blurs in every browser (canvas filters are missing in some).
      const small = makeCanvas(Math.max(4, Math.round(width / 40)), Math.max(4, Math.round(height / 40)));
      (small.getContext('2d') as Ctx).drawImage(bitmap, 0, 0, small.width, small.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(small, 0, 0, width, height);
    } else ctx.drawImage(bitmap, 0, 0, width, height);
    return { src: await toJpegDataUrl(canvas, quality), width, height };
  } finally {
    bitmap.close();
  }
}

/** Resizes each picture in turn; an unreadable one gives null (the PDF then shows its file name). */
export async function resizeImages(jobs: ImageJob[], onProgress?: (done: number, total: number) => void): Promise<(PdfImage | null)[]> {
  const out: (PdfImage | null)[] = [];
  for (const job of jobs) {
    try {
      out.push(await resizeImage(job));
    } catch {
      out.push(null);
    }
    onProgress?.(out.length, jobs.length);
  }
  return out;
}
