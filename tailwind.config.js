/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // tech-saas lane (REFERENCE_STYLES): near-black dominant + cool grays +
        // ONE sharp accent. The accent is an electric lime — confident, modern,
        // deliberately NOT default-blue or AI-mauve.
        base: { DEFAULT: '#0A0B0D', raised: '#121317', high: '#181A20', line: '#23262E', hover: '#1C1F26' },
        fog: { DEFAULT: '#E6E8EC', muted: '#9BA1AD', soft: '#6B7280', faint: '#474C56' },
        lime: { DEFAULT: '#CDF24E', deep: '#A8CC2E', dark: '#1F2610', glow: '#CDF24E' },
        ice: { DEFAULT: '#7DD3FC', soft: '#1A2A33' },
        amberx: { DEFAULT: '#FBBF55', soft: '#2A2310' },
        rose: { DEFAULT: '#FB7185', soft: '#2A1419' },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgb(205 242 78 / 0.18), 0 12px 40px -16px rgb(205 242 78 / 0.25)',
        panel: '0 20px 60px -24px rgb(0 0 0 / 0.7)',
      },
      maxWidth: { content: '1280px' },
    },
  },
  plugins: [],
}
