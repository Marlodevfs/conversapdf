/**
 * GoatCounter events. Only call these from something the visitor just did
 * (loaded a chat, clicked download): the page view itself is counted by
 * count.js on its own. Names are the event paths shown in the dashboard.
 *
 *   file_added      the visitor dropped / picked files (title: chat | screenshots)
 *   chat_loaded     a chat was parsed and is ready to export
 *   load_failed     loading the files failed (title: error code)
 *   lang_suggest_accepted  the visitor clicked the language banner (title: target language)
 *   pdf_generated   a PDF was built and the download started (title: edition)
 *   limit_reached   the loaded chat / screenshots are past the free limit (title: messages | screenshots)
 *   export_blocked  the visitor asked for a PDF and did not get it (title: payment | error)
 *
 * Nothing about the chat itself is ever sent. Silent when count.js is absent
 * (ad blocker, localhost, no GoatCounter code configured).
 */
export type TrackedEvent = 'file_added' | 'chat_loaded' | 'load_failed' | 'lang_suggest_accepted' | 'pdf_generated' | 'limit_reached' | 'export_blocked';

export function trackEvent(name: TrackedEvent, title?: string) {
  try {
    (window as any).goatcounter?.count?.({ path: name, title: title || name, event: true });
  } catch {}
}
