import type { LoadedChat } from './whatsapp/load';

/** The id a payment is remembered under. Apart from load.ts, which the page only downloads once a file is chosen. */
export const unlockKey = (chat: Pick<LoadedChat, 'sha256' | 'unlockId'> | null | undefined) => chat?.unlockId ?? chat?.sha256;
