'use client';

import { useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

type Item = { href: string; label: string; primary?: boolean };

/**
 * Menu for screens under the desktop breakpoint, where the header's links are
 * hidden. A <details> element: it opens and closes without JavaScript, and
 * the script only adds what a menu is expected to do (close on Escape, on a
 * click outside, and after choosing a link that stays on the same page).
 */
export default function MobileMenu({ label, items }: { label: string; items: Item[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => {
      if (ref.current?.open) ref.current.open = false;
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ref.current?.open) {
        close();
        ref.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary
        aria-label={label}
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-sand bg-surface text-ink/80 hover:border-leaf hover:text-ink [&::-webkit-details-marker]:hidden"
      >
        <Menu className="h-5 w-5 group-open:hidden" aria-hidden />
        <X className="hidden h-5 w-5 group-open:block" aria-hidden />
      </summary>
      <ul className="absolute end-0 z-30 mt-2 min-w-[12rem] overflow-hidden rounded-xl border border-sand bg-surface py-1 shadow-[0_16px_32px_-16px_rgba(15,23,42,.25)]">
        {items.map((i) => (
          <li key={i.href}>
            <a
              href={i.href}
              onClick={() => {
                if (ref.current) ref.current.open = false;
              }}
              className={
                i.primary
                  ? 'mx-2 my-1 flex min-h-[44px] items-center justify-center rounded-full bg-leaf px-4 text-[15px] font-semibold text-surface hover:bg-leaf-dark'
                  : 'flex min-h-[44px] items-center px-4 text-[15px] font-medium text-ink hover:bg-paper'
              }
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
