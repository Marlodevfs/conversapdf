import type { Locale } from '@/config/site';

/**
 * A miniature of a real ConversaPDF page, shown in the hero: it says what the
 * tool makes faster than any sentence. Decorative, hidden from screen readers.
 */
import { photoAlt, samples } from '@/lib/sample-chat';
import ExhibitTag from '@/components/ExhibitTag';

export default function SamplePage({ locale }: { locale: Locale }) {
  const s = samples[locale];
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[520px] select-none pe-4">
      <ExhibitTag locale={locale} className="mb-2" />
      <div className="relative">
      {/* two sheets underneath: this is one page of several */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 animate-settle border border-sand bg-paper rtl:-translate-x-4" />
      <div className="absolute inset-0 translate-x-2 translate-y-2 animate-settle border border-sand bg-sheet rtl:-translate-x-2" />
      <div className="relative flex aspect-[210/297] animate-settle flex-col rounded-[2px] bg-sheet px-6 pb-4 pt-5 font-doc text-[12.5px] leading-snug text-sheet-ink shadow-[0_1px_0_rgba(15,23,42,.04),0_30px_60px_-24px_rgba(15,23,42,.3)]">
        <div className={`flex items-center justify-between border-b border-sheet-line pb-2 text-[10.5px] text-sheet-muted`}>
          <span className="truncate pe-3">{s.file}</span>
          <span className="whitespace-nowrap font-bold text-sheet-muted">ConversaPDF</span>
        </div>
        <div className="my-3 self-center rounded-[999px] bg-[#efe9de] px-3 py-0.5 text-[10.5px] text-sheet-muted">{s.day}</div>
        <div className="flex flex-1 flex-col gap-2">
          {s.msgs.map((m) => (
            <div key={m.time} className={`max-w-[78%] rounded-[10px] px-3 py-2 ${m.me ? 'self-end bg-sheet-tint' : 'self-start border border-sheet-line bg-sheet'}`}>
              {!m.me && <div className="mb-0.5 text-[10.5px] font-bold text-[#155741]">{m.who}</div>}
              {m.photo && (
                <img src="/sample/keys.jpg" alt={photoAlt[locale]} width={520} height={390} loading="lazy" className="mb-1.5 block h-auto w-[190px] rounded-[4px]" />
              )}
              <span className={m.mark ? 'marker animate-sweep' : undefined}>{m.text}</span>
              <div className="mt-0.5 text-end font-mono text-[10px] tabular-nums text-sheet-muted">{m.time}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-sheet-line pt-2 font-mono text-[10.5px] tabular-nums text-sheet-muted">
          <span dir="ltr">SHA-256 7f3a…c91e</span>
          <span>{s.page}</span>
        </div>
      </div>
      </div>
    </div>
  );
}
