import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#04060a',
        surface: '#0b0f16',
        surface2: '#101620',
        border: '#1c2531',
        primary: '#39ff8b',
        secondary: '#22d3ee',
        muted: '#8b97a8',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
};
export default config;