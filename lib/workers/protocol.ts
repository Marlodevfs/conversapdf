import type { PdfImage } from '@/lib/pdf/ChatDocument';
import type { ImageJob } from './image';
import type { ChatPdfJob, ShotsPdfJob } from './pdf';

/** What each job takes and gives back. */
export interface Jobs {
  unzip: { in: { bytes: Uint8Array; names: string[] }; out: { entries: Record<string, Uint8Array>; bytes: Uint8Array } };
  images: { in: ImageJob[]; out: (PdfImage | null)[] };
  chatPdf: { in: ChatPdfJob; out: Blob };
  shotsPdf: { in: ShotsPdfJob; out: Blob };
}
export type JobKind = keyof Jobs;

export type ToWorker = { id: number; kind: JobKind; payload: unknown };
export type FromWorker =
  | { ready: true }
  | { id: number; progress: [number, number] }
  | { id: number; result: unknown }
  /** `bytes`: the zip given back after a failed unzip, so it can still be used. */
  | { id: number; error: string; bytes?: Uint8Array }
  /** This worker cannot do the job (no OffscreenCanvas): the page does it. */
  | { id: number; unsupported: true };
