/**
 * GoatCounter events. Only call these from something the visitor just did
 * (loaded a chat, clicked download): the page view itself is counted by
 * count.js on its own. Names are the event paths shown in the dashboard.
 *
 *   file_added      the visitor dropped / picked files (title: chat | screenshots | analyzer)
 *   chat_loaded     a chat was parsed and is ready to export (title: app, "analyzer-<app>" from the analyzer)
 *   load_failed     loading the files failed (title: error code, "analyzer-<code>" from the analyzer)
 *   lang_suggest_accepted  the visitor clicked the language banner (title: target language)
 *   preview_opened  the visitor opened the free preview of a paid PDF (title: chat | screenshots)
 *   checkout_opened the Polar checkout was shown (title: edition)
 *   checkout_closed the visitor closed the checkout without paying (title: edition)
 *   checkout_paid   Polar reported the payment as done (title: edition)
 *   pdf_generated   a PDF was built and the download started (title: "<edition>-free" | "<edition>-paid",
 *                   "screens-<edition>-free" | "screens-<edition>-paid" for screenshots)
 *   limit_reached   the loaded chat / screenshots are past the free limit (title: messages | screenshots | messages-analyzer)
 *   export_blocked  the visitor asked for a PDF and did not get it (title: payment | error)
 *
 * Nothing about the chat itself is ever sent. Silent when count.js is absent
 * (ad blocker, localhost, no GoatCounter code configured).
 */
export type TrackedEvent =
  | 'file_added'
  | 'chat_loaded'
  | 'load_failed'
  | 'lang_suggest_accepted'
  | 'preview_opened'
  | 'checkout_opened'
  | 'checkout_closed'
  | 'checkout_paid'
  | 'pdf_generated'
  | 'limit_reached'
  | 'export_blocked';

export function trackEvent(name: TrackedEvent, title?: string) {
  try {
    (window as any).goatcounter?.count?.({ path: name, title: title || name, event: true });
  } catch {}
}
