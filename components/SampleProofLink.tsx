'use client';

import { useEffect, useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';
import type { Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { trackEvent } from '@/lib/track';

const FILE = 'conversapdf-sample.pdf';

/**
 * Builds a made-up chat in the evidence edition: what the paid PDF looks like,
 * before paying. The download starts by itself; the two links stay on the page
 * for the browsers that ignore it (in-app webviews, blocked downloads). No tab
 * is opened ahead of the PDF: many browsers cannot display one there.
 */
export default function SampleProofLink({ locale }: { locale: Locale }) {
  const S = useStrings();
  const P = S.paywall;
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => () => URL.revokeObjectURL(url), [url]);

  const build = async () => {
    trackEvent('sample_loaded', 'proof');
    setBusy(true);
    setFailed(false);
    try {
      const { buildSampleProof } = await import('@/lib/sample-proof');
      const next = URL.createObjectURL(await buildSampleProof(locale));
      setUrl(next);
      const a = document.createElement('a');
      a.href = next;
      a.download = FILE;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      console.error('[pdf]', e);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  // Arabic PDFs lose some letters and scramble numeric dates (lib/pdf/ChatDocument.tsx): no showcase until fixed.
  if (locale === 'ar') return null;

  const link = 'inline-flex min-h-11 items-center gap-2 text-start text-sm font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark';

  return (
    <div>
      <button type="button" onClick={build} disabled={busy} className={`${link} disabled:opacity-60`}>
        {busy ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden /> : <FileText className="h-4 w-4 shrink-0" aria-hidden />}
        {P.proofSample}
      </button>
      {url && !busy && (
        <div role="status" className="mt-1 border-2 border-ink bg-surface px-3 py-2 text-sm">
          <p>{P.proofReady}</p>
          <div className="flex flex-wrap gap-x-5">
            <a href={url} download={FILE} className={link}>
              <Download className="h-4 w-4 shrink-0" aria-hidden />
              {P.download}
            </a>
            <a href={url} target="_blank" rel="noopener" className={link}>
              {P.proofOpen}
            </a>
          </div>
        </div>
      )}
      {failed && (
        <p role="alert" className="mt-1 border-2 border-ink bg-surface px-3 py-2 text-sm font-semibold">
          {P.proofError}
        </p>
      )}
    </div>
  );
}
