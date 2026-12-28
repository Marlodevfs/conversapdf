import type { CSSProperties } from 'react';
import type { Locale } from '@/config/site';

/**
 * A miniature of a real ConversaPDF page: it says what the tool makes faster
 * than any sentence. The sheet is decorative, hidden from screen readers.
 */
import { photoAlt, replayLabel, samples } from '@/lib/sample-chat';
import ExhibitTag from '@/components/ExhibitTag';
import SampleStage from '@/components/SampleStage';

/** When each bubble comes in, in seconds: the highlighted one leaves room for the typing dots. */
const BUBBLE = [0.1, 0.5, 0.95, 1.7, 2.5];
const at = (seconds: number) => ({ '--at': `${seconds}s` }) as CSSProperties;

export default function SamplePage({ locale }: { locale: Locale }) {
  const s = samples[locale];
  return (
    <SampleStage tag={<ExhibitTag locale={locale} />} replay={replayLabel[locale]}>
      <div aria-hidden className="relative select-none">
      {/* two sheets underneath: this is one page of several */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 border border-sand bg-paper rtl:-translate-x-4" />
      <div className="absolute inset-0 translate-x-2 translate-y-2 border border-sand bg-sheet rtl:-translate-x-2" />
      <div className="relative flex aspect-[210/297] flex-col rounded-[2px] bg-sheet px-6 pb-4 pt-5 font-doc text-[12.5px] leading-snug text-sheet-ink shadow-[0_1px_0_rgba(15,23,42,.04),0_30px_60px_-24px_rgba(15,23,42,.3)]">
        <div className={`flex items-center justify-between border-b border-sheet-line pb-2 text-[10.5px] text-sheet-muted`}>
          <span className="truncate pe-3">{s.file}</span>
          <span className="whitespace-nowrap font-bold text-sheet-muted">ConversaPDF</span>
        </div>
        <div className="my-3 self-center rounded-[999px] bg-[#efe9de] px-3 py-0.5 text-[10.5px] text-sheet-muted">{s.day}</div>
        <div className="flex flex-1 flex-col gap-2">
          {s.msgs.map((m, i) => (
            <div key={m.time} className={`relative flex max-w-[78%] ${m.me ? 'self-end' : 'self-start'}`}>
              {m.mark && (
                <span className="stage-typing absolute start-0 top-0 rounded-[10px] border border-sheet-line px-3 py-1.5 tracking-widest text-sheet-muted opacity-0" style={at(BUBBLE[i] - 0.35)}>
                  •••
                </span>
              )}
              <div className={`stage-bubble rounded-[10px] px-3 py-2 ${m.me ? 'bg-sheet-tint' : 'border border-sheet-line bg-sheet'}`} style={at(BUBBLE[i])}>
                {!m.me && <div className="mb-0.5 text-[10.5px] font-bold text-[#155741]">{m.who}</div>}
                {m.photo && (
                  <img src="/sample/keys.jpg" alt={photoAlt[locale]} width={520} height={390} loading="lazy" className="mb-1.5 block h-auto w-[190px] rounded-[4px]" />
                )}
                {/* The highlighter starts 200 ms after its bubble has arrived. */}
                <span className={m.mark ? 'marker stage-marker' : undefined} style={m.mark ? at(BUBBLE[i] + 0.5) : undefined}>{m.text}</span>
                <div className="mt-0.5 text-end font-mono text-[10px] tabular-nums text-sheet-muted">{m.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="stage-seal flex items-center justify-between border-t border-sheet-line pt-2 font-mono text-[10.5px] tabular-nums text-sheet-muted" style={at(3)}>
          <span dir="ltr">SHA-256 7f3a…c91e</span>
          <span>{s.page}</span>
        </div>
      </div>
      </div>
    </SampleStage>
  );
}
