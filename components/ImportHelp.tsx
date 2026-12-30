'use client';

import { useEffect, useRef } from 'react';
import { FileArchive, MessageCircle, Upload } from 'lucide-react';
import { hasFeature, type Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import type { UiStrings } from '@/lib/i18n/ui';
import { importGuideSlug } from '@/lib/guides/import-links';

/**
 * Shown when the file is not a chat export (no _chat.txt in the .zip, a file of
 * another kind, an empty one): what is wrong with it, then the three steps of a good export, instead of an
 * error that leaves the visitor stuck.
 */
export default function ImportHelp({ locale, error }: { locale: Locale; error: keyof UiStrings['tool']['errors'] }) {
  const { importHelp: h, screens, ui } = useStrings();
  const cause = ui.tool.errors[error];
  /** A chat export that is broken or incomplete: "this is not a chat export" would be wrong. */
  const broken = error === 'no-chat-file' || error === 'bad-zip' || error === 'empty';
  const ref = useRef<HTMLDivElement>(null);
  // It appears above the file button: on a phone it would open out of sight.
  useEffect(() => ref.current?.scrollIntoView({ block: 'nearest' }), [error]);
  const slug = importGuideSlug[locale];
  return (
    <div ref={ref} role="alert" className="mb-4 scroll-mt-24 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-ink sm:p-5">
      <p className="text-base font-bold">{broken ? cause : h.title}</p>
      <p className="mt-1 text-ink/85">{broken ? h.intro : cause}</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {h.steps.map((step, i) => {
          const Icon = [MessageCircle, FileArchive, Upload][i];
          return (
            <li key={step} className="flex gap-3 rounded-lg bg-surface p-3 sm:flex-col sm:gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-leaf-light text-leaf">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <span>
                <span className="me-1 font-bold text-leaf">{i + 1}.</span>
                {step}
              </span>
            </li>
          );
        })}
      </ol>
      <a href={slug ? `/${locale}/${slug}` : `/${locale}#how`} className="mt-4 inline-block font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark">
        {h.link}
      </a>
      {hasFeature(locale, 'screens') && (
        <p className="mt-2">
          <a href={`/${locale}/${screens.slug}`} className="inline-flex min-h-11 items-center border border-leaf bg-surface px-4 py-2 font-semibold text-leaf hover:bg-leaf-light">
            {h.shots}
          </a>
        </p>
      )}
    </div>
  );
}
