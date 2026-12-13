/**
 * GoatCounter events. Only call these from something the visitor just did
 * (loaded a chat, clicked download): the page view itself is counted by
 * count.js on its own.
 *
 * GoatCounter groups hits by path only and keeps the first title it saw for a path,
 * so the detail goes into the path itself: trackEvent('pdf_generated', 'text-free')
 * is recorded as "pdf_generated-text-free", one dashboard row per combination.
 * The detail listed in brackets below is that suffix.
 *
 *   file_added      the visitor dropped / picked files (detail: chat | screenshots | analyzer)
 *   chat_loaded     a chat was parsed and is ready to export (detail: app, "analyzer-<app>" from the analyzer)
 *   load_failed     loading the files failed (detail: error code, "analyzer-<code>" from the analyzer)
 *   lang_suggest_accepted  the visitor clicked the language banner (detail: target language)
 *   dates_swapped   the visitor swapped day and month on a chat whose date order was guessed
 *   preview_opened  the visitor opened the free preview of a paid PDF (detail: chat | screenshots)
 *   checkout_clicked   the visitor clicked the buy button, just before the checkout opens (detail: chat | analyzer | screenshots)
 *   checkout_opened    the Polar checkout was shown (detail: chat | analyzer | screenshots)
 *   checkout_closed    the visitor closed the checkout without paying (detail: chat | analyzer | screenshots)
 *   checkout_completed Polar reported the payment as done (detail: chat | analyzer | screenshots)
 *   checkout_restored  the payment page reloaded the tab and the saved chat / screenshots came back (detail: chat | screenshots)
 *   pdf_generated   a PDF was built and the download started (detail: "<edition>-free" | "<edition>-paid",
 *                   "screens-<edition>-free" | "screens-<edition>-paid" for screenshots)
 *   sample_loaded   the visitor tried the made-up sample chat (detail: chat | analyzer)
 *   chat_size       size of a loaded chat, in buckets (detail: le25 | le100 | le500 | le2000 | gt2000)
 *   paywall_seen    the one offer came on screen (detail: chat | analyzer | screenshots)
 *   limit_reached   the loaded chat / screenshots are past the free limit (detail: messages | screenshots | messages-analyzer)
 *   export_blocked  the visitor asked for a PDF and did not get it (detail: payment | error)
 *
 * Nothing about the chat itself is ever sent. Silent when count.js is absent
 * (ad blocker, localhost, no GoatCounter code configured).
 */
export type TrackedEvent =
  | 'file_added'
  | 'chat_loaded'
  | 'load_failed'
  | 'lang_suggest_accepted'
  | 'dates_swapped'
  | 'preview_opened'
  | 'checkout_clicked'
  | 'checkout_opened'
  | 'checkout_closed'
  | 'checkout_completed'
  | 'checkout_restored'
  | 'pdf_generated'
  | 'sample_loaded'
  | 'chat_size'
  | 'paywall_seen'
  | 'limit_reached'
  | 'export_blocked';

export function trackEvent(name: TrackedEvent, detail?: string) {
  const path = detail ? `${name}-${detail}` : name;
  try {
    (window as any).goatcounter?.count?.({ path, title: path, event: true });
  } catch {}
}
