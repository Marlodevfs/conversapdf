import type { ChatMessage } from '@/lib/whatsapp/parse';

const IMAGE = /\.(jpe?g|png|webp)$/i;

/** Index of the first message whose photo is really in the export, -1 when there is none. */
export const firstPhotoIndex = (messages: ChatMessage[], has: (name: string) => boolean): number =>
  messages.findIndex((m) => m.author != null && !!m.attachment && IMAGE.test(m.attachment) && has(m.attachment));
