export default {
  content: [
    './index.html',
    './portal.html',
    './src/**/*.{js,jsx}',
    './src-portal/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#136F43',
        'primary-mid': '#1E8C56',
        'primary-deep': '#0B4D2E',
        'primary-soft': '#EAF5EE',
        gold: '#FFCD00',
        'gold-soft': '#FFF8DB',
        'gold-ink': '#8A5A00',
        accent: '#C8102E',
        'accent-soft': '#FEF2F4',
        paper: '#FAFAF7',
        'canvas-outer': '#ECEBE6',
        ink: '#0C1B14',
        'ink-muted': '#33453D',
        'ink-secondary': '#33453D',
        brand: '#0F5E3C',
        'brand-mid': '#157347',
        'brand-deep': '#0B472D',
        'brand-soft': '#EAF5EE',
        crimson: '#DC2626',
        'crimson-soft': '#FEF2F2',
        amberbrand: '#D97706',
        'amberbrand-soft': '#FFFBEB',
        mintbg: '#F4FAF6',
        sagebg: '#EAF5EE'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif']
      },
      boxShadow: {
        sheet: '0 24px 64px rgba(12, 27, 20, 0.07)',
        card: '0 8px 30px rgba(0, 0, 0, 0.04)',
        glass: '0 14px 36px rgba(19, 111, 67, 0.14)',
        portal: '0 8px 30px rgba(15, 94, 60, 0.05)',
        portalHover: '0 14px 36px rgba(15, 94, 60, 0.09)'
      }
    }
  },
  plugins: []
};
