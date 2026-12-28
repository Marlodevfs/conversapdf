'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

type Stage = 'static' | 'wait' | 'play';

/**
 * Plays the sample page once, when a quarter of it is on screen: bubbles, the
 * highlighter, then the sealed footer (app/globals.css). The HTML is the
 * finished page: nothing is hidden without JavaScript or with reduced motion.
 */
export default function SampleStage({ tag, replay, children }: { tag: ReactNode; replay: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>('static');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.25) {
          setStage('play');
          io.disconnect();
        } else setStage('wait');
      },
      { threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Two frames in the waiting state, so the browser restarts the animations. */
  const again = () => {
    setStage('wait');
    requestAnimationFrame(() => requestAnimationFrame(() => setStage('play')));
  };

  return (
    <div ref={ref} data-stage={stage} className="relative mx-auto w-full max-w-[520px] pe-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        {tag}
        {/* Keeps its place before it shows: no layout shift. */}
        <button
          type="button"
          onClick={again}
          className={`-my-2 inline-flex min-h-11 items-center gap-1.5 px-1 text-xs font-semibold text-ink/70 underline-offset-4 hover:text-ink hover:underline motion-reduce:hidden ${stage === 'static' ? 'invisible' : ''}`}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          {replay}
        </button>
      </div>
      {children}
    </div>
  );
}
