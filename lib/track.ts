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
 *   load_failed     loading the files failed (detail: error code; from the analyzer only "analyzer-too-big"
 *                   and "analyzer-generic" now, the rest is split into the fail_analyzer_* events below)
 *   lang_suggest_accepted  the visitor clicked the language banner (detail: target language)
 *   dates_swapped   the visitor swapped day and month on a chat whose date order was guessed
 *   preview_opened  the visitor opened the free preview of a paid PDF (detail: chat | screenshots)
 *   checkout_intro     the visitor clicked the buy button: the screen that explains the payment is shown (detail: chat | analyzer | screenshots)
 *   checkout_clicked   the visitor went on from that screen (before 27 December 2026: clicked the buy button), just before the checkout opens (detail: chat | analyzer | screenshots)
 *   checkout_opened    the Polar checkout was shown (detail: chat | analyzer | screenshots)
 *   checkout_closed    the visitor closed the checkout without paying (detail: chat | analyzer | screenshots)
 *   checkout_completed Polar reported the payment as done (detail: chat | analyzer | screenshots)
 *   checkout_restored  the payment page reloaded the tab and the saved chat / screenshots came back (detail: chat | screenshots)
 *   pdf_generated   a PDF was built and the download started (detail: "<edition>-free" | "<edition>-paid",
 *                   "screens-<edition>-free" | "screens-<edition>-paid" for screenshots)
 *   sample_loaded   the visitor tried the made-up sample chat (detail: chat | analyzer), or opened the sample evidence PDF (detail: proof)
 *   chat_size       size of a loaded chat, in buckets (detail: le25 | le100 | le500 | le2000 | gt2000)
 *   paywall_seen    the one offer came on screen (detail: chat | analyzer | screenshots)
 *   limit_reached   the loaded chat / screenshots are past the free limit (detail: messages | screenshots; messages-analyzer until
 *                   December 2026, when the statistics became free at any length)
 *   export_blocked  the visitor asked for a PDF and did not get it (detail: payment | error)
 *
 * Why the analyzer refused a file, one event each, no detail (since December 2026; before
 * that they were all "load_failed-analyzer-not-whatsapp"):
 *   fail_analyzer_ext_img    a photo or screenshot
 *   fail_analyzer_ext_pdf    a PDF
 *   fail_analyzer_ext_zip    a zip with no chat inside, or a broken zip
 *   fail_analyzer_ext_other  another binary file (video, audio, office document...)
 *   fail_analyzer_empty      an empty file, or a few characters only
 *   fail_analyzer_unrecognized_line   a text file no reader recognised, on a LINE page (ja, zh-tw)
 *   fail_analyzer_unrecognized_other  the same on the other analyzer pages
 *   fail_analyzer_read_error the browser could not read the file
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
  | 'checkout_intro'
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
  | 'export_blocked'
  | 'fail_analyzer_ext_img'
  | 'fail_analyzer_ext_pdf'
  | 'fail_analyzer_ext_zip'
  | 'fail_analyzer_ext_other'
  | 'fail_analyzer_empty'
  | 'fail_analyzer_unrecognized_line'
  | 'fail_analyzer_unrecognized_other'
  | 'fail_analyzer_read_error';

/** The analyzer's event for a refused file (see the fail_analyzer_* list above). */
export function analyzerFailEvent(
  reason: 'ext_img' | 'ext_pdf' | 'ext_zip' | 'ext_other' | 'empty' | 'unrecognized' | 'read_error',
  linePage: boolean
): TrackedEvent {
  if (reason === 'unrecognized') return linePage ? 'fail_analyzer_unrecognized_line' : 'fail_analyzer_unrecognized_other';
  return `fail_analyzer_${reason}`;
}

export function trackEvent(name: TrackedEvent, detail?: string) {
  const path = detail ? `${name}-${detail}` : name;
  try {
    (window as any).goatcounter?.count?.({ path, title: path, event: true });
  } catch {}
}
