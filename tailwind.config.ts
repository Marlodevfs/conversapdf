import type { Config } from 'tailwindcss';

/**
 * "The quote": warm paper and black ink; yellow only on the highlight and the exhibit tag.
 * Token names kept from earlier themes: paper = tinted band, ink = text,
 * sand = hairlines, leaf = action colour (ink), marker = highlighter yellow,
 * sheet = the printed PDF.
 */
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    // Square corners everywhere. Only the drawn PDF pages keep arbitrary radii: they copy the PDF.
    borderRadius: { none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', '2xl': '0', '3xl': '0', full: '0' },
    extend: {
      colors: {
        ink: '#0b0b0b',
        paper: '#f6f3eb',
        surface: { DEFAULT: '#ffffff', raised: '#ffffff' },
        leaf: { DEFAULT: '#0b0b0b', dark: '#000000', light: '#ece8dc' },
        sand: '#ded9cb',
        marker: '#ffe53b',
        sheet: { DEFAULT: '#ffffff', ink: '#1f2a24', line: '#e4ddd0', tint: '#e8f1ec', muted: '#5a605b' },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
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
