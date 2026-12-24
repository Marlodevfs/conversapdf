'use client';

import { useState } from 'react';
import { FileText, Loader2 } from 'lucide-react';
import type { Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { trackEvent } from '@/lib/track';

/** Opens a made-up chat in the evidence edition in a new tab: what the paid PDF looks like, before paying. */
export default function SampleProofLink({ locale }: { locale: Locale }) {
  const S = useStrings();
  const [busy, setBusy] = useState(false);

  const open = async () => {
    // Open the tab now (inside the click) so pop-up blockers allow it.
    const win = window.open('', '_blank');
    trackEvent('sample_loaded', 'proof');
    setBusy(true);
    try {
      const { buildSampleProof } = await import('@/lib/sample-proof');
      const url = URL.createObjectURL(await buildSampleProof(locale));
      if (win) win.location.href = url;
      else {
        // Blocked tab: download it, never leave the page (a loaded chat would be lost).
        const a = document.createElement('a');
        a.href = url;
        a.download = 'conversapdf-sample.pdf';
        a.click();
      }
      setTimeout(() => URL.revokeObjectURL(url), 5 * 60 * 1000);
    } catch (e) {
      console.error('[pdf]', e);
      win?.close();
    } finally {
      setBusy(false);
    }
  };

  // Arabic PDFs lose some letters and scramble numeric dates (lib/pdf/ChatDocument.tsx): no showcase until fixed.
  if (locale === 'ar') return null;

  return (
    <button
      type="button"
      onClick={open}
      disabled={busy}
      className="inline-flex min-h-11 items-center gap-2 text-start text-sm font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark disabled:opacity-60"
    >
      {busy ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden /> : <FileText className="h-4 w-4 shrink-0" aria-hidden />}
      {S.paywall.proofSample}
    </button>
  );
}
