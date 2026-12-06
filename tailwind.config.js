/** @type {import('tailwindcss').Config} */
// Design tokens for Campus Research Matchmaker.
// These mirror the Figma "Design System" page. If Member 1 changes a token
// in Figma, change it here only; every screen reads from these names.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1D4ED8', pressed: '#1E3A8A', soft: '#DBEAFE' },
        secondary: { DEFAULT: '#0F766E', soft: '#CCFBF1' },
        // Member 1 design-system tokens (Figma "Design Tokens"), prefixed ds- so they do not clash with the team kit above.
        'ds-primary': { DEFAULT: '#2B5BFF', dark: '#1E40D6' },
        'ds-secondary': '#0B7A75',
        'ds-background': '#F5F7FC',
        'ds-ink': '#1B2438',
        'ds-muted': '#667085',
        'ds-line': '#E1E6F0',
        'ds-success': '#0F7B53',
        'ds-disabled': '#E4E7EC',
        danger: '#C62828',
        background: '#F5F7FC',
        bg: '#F7F8FA',
        surface: '#FFFFFF',
        ink: { DEFAULT: '#111827', muted: '#4B5563', faint: '#6B7280' },
        line: '#D1D5DB',
        error: { DEFAULT: '#B91C1C', soft: '#FEE2E2' },
        success: { DEFAULT: '#15803D', soft: '#DCFCE7' },
        warning: { DEFAULT: '#92400E', soft: '#FEF3C7' },
        disabled: { bg: '#E5E7EB', text: '#6B7280' },
        neutral: { soft: '#F1F5F9', text: '#334155' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      fontSize: {
        h1: ['24px', { lineHeight: '32px', fontWeight: '700' }],
        h2: ['18px', { lineHeight: '24px', fontWeight: '600' }],
        body: ['16px', { lineHeight: '24px' }],
        caption: ['14px', { lineHeight: '20px' }],
        button: ['16px', { lineHeight: '24px', fontWeight: '700' }],
        title: ['16px', { lineHeight: '24px', fontWeight: '700' }],
      },
      borderRadius: { card: '12px', btn: '8px', pill: '999px', r8: '8px', r12: '12px', r16: '16px' },
      boxShadow: { card: '0 1px 3px rgba(17,24,39,0.08)' },
    },
  },
  plugins: [],
}
