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
        sans: ['var(--font-bricolage, "Bricolage Grotesque Variable")', '"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-bricolage, "Bricolage Grotesque Variable")', '"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        doc: ['"Noto Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { display: '-0.02em' },
    },
  },
  plugins: [],
} satisfies Config;
