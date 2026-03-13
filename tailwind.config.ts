import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        bg2: '#0f0f18',
        surface: '#14141f',
        stroke: '#1e1e30',
        amber: { DEFAULT: '#e8a030', 2: '#f5c060' },
        cream: '#d8d8e8',
        muted: '#6060a0',
        dim: '#2a2a48',
        snow: '#f0f0fc',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        syne: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-syne-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
