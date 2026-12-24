import { zipSync, strToU8 } from 'fflate';
import type { Locale } from '@/config/site';
import { sampleFollowUp, samples } from '@/lib/sample-chat';

/** The drawing of the hero's sample page (front door), as a JPEG. Null when the browser cannot draw it. */
async function samplePhoto(): Promise<Uint8Array | null> {
  try {
    const c = document.createElement('canvas');
    c.width = 1120;
    c.height = 672;
    const g = c.getContext('2d')!;
    g.scale(8, 8);
    const rect = (color: string, x: number, y: number, w: number, h: number) => {
      g.fillStyle = color;
      g.fillRect(x, y, w, h);
    };
    rect('#dcebe3', 0, 0, 140, 84);
    rect('#c9d8cf', 0, 58, 140, 26);
    rect('#b7c7bd', 53, 13, 36, 52);
    rect('#f0f3ee', 54, 14, 34, 50);
    rect('#f6faf7', 18, 20, 22, 18);
    rect('#f1f7f3', 100, 22, 24, 30);
    g.fillStyle = '#155741';
    g.beginPath();
    g.arc(81, 40, 2, 0, 7);
    g.fill();
    const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/jpeg', 0.85));
    return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/** The name the visitor plays in the sample chat. */
export const sampleMe = (locale: Locale) => samples[locale].msgs.find((m) => m.me)?.who ?? '';

/**
 * A made-up WhatsApp (iPhone) export with one photo and times to the second, spread over
 * three days: short enough to be free, long enough to show every version of the PDF.
 */
export async function sampleChatFile(locale: Locale): Promise<File> {
  const s = samples[locale];
  const me = sampleMe(locale);
  const other = s.msgs.find((m) => !m.me)?.who ?? 'Contact';
  const photo = await samplePhoto();
  const photoName = '00000002-PHOTO-2026-09-17-18-03-09.jpg';
  const lines: string[] = [];
  s.msgs.forEach((m, i) => {
    if (m.photo && photo) lines.push(`[17/09/2026, ${m.time}:09] ${m.who}: <attached: ${photoName}>`);
    lines.push(`[17/09/2026, ${m.time}:${14 + i * 9}] ${m.who}: ${m.text}`);
  });
  const later = ['21/09/2026, 09:12:31', '21/09/2026, 12:40:05', '28/09/2026, 08:55:47', '28/09/2026, 19:21:16', '28/09/2026, 19:23:02'];
  sampleFollowUp[locale].forEach((text, i) => lines.push(`[${later[i]}] ${i % 2 ? other : me}: ${text}`));
  const zip = zipSync({ '_chat.txt': strToU8(lines.join('\n') + '\n'), ...(photo ? { [photoName]: photo } : {}) });
  return new File([zip as BlobPart], `WhatsApp Chat - ${other}.zip`, { type: 'application/zip' });
}
