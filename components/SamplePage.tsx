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

/** The photo of the sample chat: a key and its tag left on a letterbox. */
function KeysPhoto() {
  return (
    <svg viewBox="0 0 160 100" className="mb-1.5 block w-[170px] rounded-[4px]">
      <rect width="160" height="100" fill="#8b9094" />
      <rect x="10" y="12" width="140" height="76" rx="3" fill="#b9bec2" />
      <rect x="34" y="24" width="92" height="7" rx="3.5" fill="#3f4448" />
      <g transform="translate(5 6)" fill="#000" opacity=".18">
        <circle cx="62" cy="62" r="13" />
        <rect x="72" y="59" width="46" height="7" rx="2" />
      </g>
      <circle cx="62" cy="62" r="13" fill="#c9a24a" />
      <circle cx="58" cy="62" r="4" fill="#b9bec2" />
      <path d="M72 58.500h46l4 3.500-4 3.500h-6v5h-6v-5h-4v4h-6v-4H72z" fill="#c9a24a" />
      <path d="M55 52c-8-9-14-6-17 0" fill="none" stroke="#565b5f" strokeWidth="2" />
      <rect x="23" y="50" width="20" height="30" rx="3" fill="#f4f1e8" transform="rotate(14 33 65)" />
    </svg>
  );
}

/** `peek`: two of its messages, the question and the highlighted answer, sliding out from behind the tool on phones. */
export default function SamplePage({ locale, peek = false }: { locale: Locale; peek?: boolean }) {
  const s = samples[locale];
  return (
    <div aria-hidden className={`relative mx-auto w-full select-none ${peek ? 'h-[146px] max-w-[380px] overflow-hidden px-4 pt-1 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]' : 'max-w-[520px] pe-4'}`}>
      <span className={peek ? 'absolute end-3 top-2 z-10 rounded-sm bg-marker px-2 py-0.5 text-[11px] font-semibold text-ink' : 'mb-2 inline-block rounded-sm bg-marker px-2 py-0.5 text-xs font-semibold text-ink'}>
        {exampleLabel[locale]}
      </span>
      <div className="relative">
      {/* two sheets underneath: this is one page of several */}
      {!peek && <div className="absolute inset-0 translate-x-4 translate-y-4 animate-settle border border-sand bg-paper rtl:-translate-x-4" />}
      {!peek && <div className="absolute inset-0 translate-x-2 translate-y-2 animate-settle border border-sand bg-sheet rtl:-translate-x-2" />}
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
              {m.photo && <KeysPhoto />}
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
