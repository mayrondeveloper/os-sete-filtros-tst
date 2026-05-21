/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        navy: {
          700: '#334155',
          800: '#1E293B',
          850: '#162033',
          900: '#0F172A',
          950: '#0B1220',
          975: '#070C18',
        },
        gold: {
          300: '#E8D4A0',
          400: '#D6BB7E',
          500: '#C9A961',
          600: '#A88B47',
          700: '#876F37',
        },
        cream: {
          50: '#F7F5F0',
          100: '#EFEBE0',
          200: '#E4DECA',
        },
        ink: {
          300: '#94A3B8',
          500: '#6B7280',
          700: '#3F4756',
          900: '#1A1F2C',
          950: '#0A0E1A',
        },
        burgundy: {
          600: '#7A1F2B',
          700: '#5E1721',
        },
        'off-white': '#E8E6E1',
        parchment: '#F2EEE3',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['"Inter Tight"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xs': ['clamp(2.5rem, 7vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(3rem, 9vw, 5.5rem)', { lineHeight: '1.03', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(3.5rem, 11vw, 7rem)', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(4.5rem, 14vw, 9rem)', { lineHeight: '0.95', letterSpacing: '-0.035em' }],
        'display-xl': ['clamp(5rem, 18vw, 12rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
      },
      letterSpacing: {
        eyebrow: '0.22em',
        tightest: '-0.045em',
      },
      maxWidth: {
        prose: '65ch',
        readable: '38rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)', filter: 'blur(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        'rule-draw': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'rule-draw': 'rule-draw 1.2s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(110deg, #C9A961 30%, #E8D4A0 50%, #C9A961 70%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
