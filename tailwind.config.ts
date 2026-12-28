import type { Config } from 'tailwindcss';

/**
 * "The document": white paper, black ink, and the highlighter as the only accent.
 * Token names kept from earlier themes: paper = tinted band, ink = text,
 * sand = hairlines, leaf = action colour (ink), marker = highlighter yellow,
 * sheet = the printed PDF.
 */
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        paper: '#f5f5f4',
        surface: { DEFAULT: '#ffffff', raised: '#ffffff' },
        leaf: { DEFAULT: '#111827', dark: '#000000', light: '#fdf6c3' },
        sand: '#e4e4e7',
        marker: '#f5e14a',
        sheet: { DEFAULT: '#ffffff', ink: '#1f2a24', line: '#e4ddd0', tint: '#e8f1ec', muted: '#5a605b' },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Schibsted Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        doc: ['"Noto Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { display: '-0.02em' },
      keyframes: {
        settle: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sweep: { '0%': { backgroundSize: '0% 100%' }, '100%': { backgroundSize: '100% 100%' } },
        breathe: {
          '0%, 100%': { opacity: '0.55', transform: 'translate(-50%, -50%) scale(1)' },
          '50%': { opacity: '0.85', transform: 'translate(-50%, -50%) scale(1.06)' },
        },
      },
      animation: {
        settle: 'settle 900ms cubic-bezier(.2,.7,.2,1) 150ms both',
        sweep: 'sweep 600ms ease-out 1100ms both',
        breathe: 'breathe 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
