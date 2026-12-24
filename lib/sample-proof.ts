import type { Locale } from '@/config/site';

/** The sample chat in the evidence edition, built like a paid one. */
export async function buildSampleProof(locale: Locale): Promise<Blob> {
  const [{ sampleChatFile, sampleMe }, { loadChatFiles }, { preparePhotos }, { runJob }] = await Promise.all([
    import('@/lib/sample-file'),
    import('@/lib/whatsapp/load'),
    import('@/lib/images'),
    import('@/lib/workers/heavy'),
  ]);
  const file = await sampleChatFile(locale);
  const chat = await loadChatFiles([{ name: file.name, bytes: new Uint8Array(await file.arrayBuffer()) }]);
  const images = await preparePhotos(chat.media, chat.messages.map((m) => m.attachment).filter(Boolean) as string[]);
  return runJob('chatPdf', {
    locale,
    edition: 'proof',
    title: chat.title,
    authors: chat.authors,
    messages: chat.messages,
    me: sampleMe(locale) || null,
    images,
    sha256: chat.sha256,
    sourceName: chat.sourceName,
    app: chat.app,
    sourceSize: chat.sourceSize,
    generatedAt: Date.now(),
    hasSeconds: chat.hasSeconds,
    preview: false,
  });
}
