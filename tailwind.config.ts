import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg-global)',
        surface: 'var(--tech-surface)',
        stroke: 'var(--tech-border)',
        amber: { DEFAULT: 'var(--tech-accent)', 2: '#f5c060' },
        cream: 'var(--text-main)',
        muted: 'var(--text-muted)',
        dim: '#2a2a48',
        snow: '#f0f0fc',
        ideas: {
          surface: 'var(--ideas-surface)',
          border: 'var(--ideas-border)',
          accent: 'var(--ideas-accent)',
        },
        creative: {
          surface: 'var(--creative-surface)',
          border: 'var(--creative-border)',
          accent: 'var(--creative-accent)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        syne: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
        fraunces: ['var(--font-fraunces)', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
