import { FileArchive, MessageCircle, Upload } from 'lucide-react';
import type { Locale } from '@/config/site';
import { importHelp } from '@/lib/i18n/trust';
import { guideByKey } from '@/lib/guides';

/**
 * Shown when the file is not a chat export (no _chat.txt in the .zip, a file of
 * another kind, an empty one): the three steps of a good export, instead of an
 * error that leaves the visitor stuck.
 */
export default function ImportHelp({ locale }: { locale: Locale }) {
  const h = importHelp[locale];
  const guide = guideByKey(locale, 'iphone') ?? guideByKey(locale, 'line') ?? guideByKey(locale, 'kakao');
  return (
    <div role="alert" className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-ink sm:p-5">
      <p className="text-base font-bold">{h.title}</p>
      <p className="mt-1 text-ink/85">{h.intro}</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {h.steps.map((step, i) => {
          const Icon = [MessageCircle, FileArchive, Upload][i];
          return (
            <li key={step} className="flex gap-3 rounded-lg bg-white p-3 sm:flex-col sm:gap-2">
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
      <a href={guide ? `/${locale}/${guide.slug}` : `/${locale}#how`} className="mt-4 inline-block font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark">
        {h.link}
      </a>
    </div>
  );
}
