export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#136F43',
        'primary-mid': '#1E8C56',
        'primary-deep': '#0B4D2E',
        'primary-soft': '#EAF5EF',
        gold: '#FFCD00',
        accent: '#C8102E',
        paper: '#FAFAF7',
        'canvas-outer': '#ECEBE6',
        ink: '#0C1B14',
        'ink-muted': '#465950'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif']
      },
      boxShadow: {
        sheet: '0 24px 64px rgba(12, 27, 20, 0.07)',
        card: '0 8px 30px rgba(0, 0, 0, 0.04)',
        glass: '0 14px 36px rgba(19, 111, 67, 0.14)'
      }
    }
  },
  plugins: []
};
