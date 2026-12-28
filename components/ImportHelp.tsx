import { FileArchive, MessageCircle, Upload } from 'lucide-react';
import { hasFeature, type Locale } from '@/config/site';
import { useStrings } from '@/components/strings/context';
import { importGuideSlug } from '@/lib/guides/import-links';

/**
 * Shown when the file is not a chat export (no _chat.txt in the .zip, a file of
 * another kind, an empty one): the three steps of a good export, instead of an
 * error that leaves the visitor stuck.
 */
export default function ImportHelp({ locale }: { locale: Locale }) {
  const { importHelp: h, screens } = useStrings();
  const slug = importGuideSlug[locale];
  return (
    <div role="alert" className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-ink sm:p-5">
      <p className="text-base font-bold">{h.title}</p>
      <p className="mt-1 text-ink/85">{h.intro}</p>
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
          <a href={`/${locale}/${screens.slug}`} className="inline-flex min-h-11 items-center font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark">
            {h.shots}
          </a>
        </p>
      )}
    </div>
  );
}
