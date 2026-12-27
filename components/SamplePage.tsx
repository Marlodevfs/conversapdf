import type { Locale } from '@/config/site';

/**
 * A miniature of a real ConversaPDF page, shown in the hero: it says what the
 * tool makes faster than any sentence. Decorative, hidden from screen readers.
 */
import { samples } from '@/lib/sample-chat';

/** Says the page is an illustration: its page count and fingerprint are made up. */
const exampleLabel: Record<Locale, string> = {
  es: "Ejemplo",
  pt: "Exemplo",
  it: "Esempio",
  fr: "Exemple",
  de: "Beispiel",
  en: "Example",
  ja: "例",
  ko: "예시",
  th: "ตัวอย่าง",
  "zh-tw": "範例",
  ar: "مثال",
  id: "Contoh",
  tr: "Örnek",
};

/** `peek`: two of its messages, the question and the highlighted answer, sliding out from behind the tool on phones. */
export default function SamplePage({ locale, peek = false }: { locale: Locale; peek?: boolean }) {
  const s = samples[locale];
  return (
    <div aria-hidden className={`relative mx-auto w-full max-w-[380px] select-none ${peek ? 'h-[146px] overflow-hidden px-4 pt-1 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]' : ''}`}>
      {!peek && <div className="room-halo " />}
      {/* sheet underneath, so it reads as a stack of printed pages */}
      {!peek && <div className="absolute inset-0 translate-x-3 translate-y-3 animate-settle rtl:-translate-x-3 rounded-[6px] bg-sheet shadow-[0_1px_0_rgba(15,23,42,.04),0_10px_30px_-10px_rgba(15,23,42,.12)]" />}
      <span className={`absolute end-3 z-10 rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-white ${peek ? 'top-2' : '-top-2.5'}`}>{exampleLabel[locale]}</span>
      <div className="relative flex aspect-[210/297] animate-settle flex-col rounded-[6px] bg-sheet px-6 pb-4 pt-5 font-doc text-[12.5px] leading-snug text-sheet-ink shadow-[0_1px_0_rgba(15,23,42,.04),0_30px_60px_-24px_rgba(15,23,42,.3)]">
        <div className={`${peek ? 'hidden' : 'flex'} items-center justify-between border-b border-sheet-line pb-2 text-[10.5px] text-sheet-muted`}>
          <span className="truncate pe-3">{s.file}</span>
          <span className="whitespace-nowrap font-bold text-sheet-muted">ConversaPDF</span>
        </div>
        {!peek && <div className="my-3 self-center rounded-full bg-[#efe9de] px-3 py-0.5 text-[10.5px] text-sheet-muted">{s.day}</div>}
        <div className="flex flex-1 flex-col gap-2">
          {(peek ? s.msgs.slice(-3) : s.msgs).map((m) => (
            <div key={m.time} className={`max-w-[78%] rounded-[10px] px-3 py-2 ${m.me ? 'self-end bg-sheet-tint' : 'self-start border border-sheet-line bg-sheet'}`}>
              {!m.me && <div className="mb-0.5 text-[10.5px] font-bold text-[#155741]">{m.who}</div>}
              {m.photo && (
                <svg viewBox="0 0 140 84" className="mb-1.5 block w-[140px] rounded-[6px]">
                  <rect width="140" height="84" fill="#dcebe3" />
                  <rect x="0" y="58" width="140" height="26" fill="#c9d8cf" />
                  <rect x="54" y="14" width="34" height="50" rx="2" fill="#f0f3ee" stroke="#b7c7bd" />
                  <circle cx="81" cy="40" r="2" fill="#155741" />
                  <rect x="18" y="20" width="22" height="18" rx="1.5" fill="#fff" opacity=".8" />
                  <rect x="100" y="22" width="24" height="30" rx="1.5" fill="#fff" opacity=".6" />
                </svg>
              )}
              <span className={m.mark ? 'marker animate-sweep' : undefined}>{m.text}</span>
              <div className="mt-0.5 text-end text-[10px] text-sheet-muted">{m.time}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-sheet-line pt-2 text-[10.5px] text-sheet-muted">
          <span>SHA-256 7f3a…c91e</span>
          <span>{s.page}</span>
        </div>
      </div>
    </div>
  );
}
