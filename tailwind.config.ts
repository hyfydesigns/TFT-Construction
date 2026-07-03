import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './sanity/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1320px',
      },
    },
    extend: {
      colors: {
        charcoal: {
          50: '#F5F5F5',
          100: '#E8E8E8',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#7A7A7A',
          600: '#5C5C5C',
          700: '#3D3D3D',
          800: '#292929',
          900: '#1A1A1A',
          950: '#111111',
        },
        brand: {
          red: '#CC0000',
          'red-dark': '#A30000',
          'red-light': '#E63946',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid clamp() headings so mobile stays readable without media queries
        'display-1': ['clamp(2.5rem, 8vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-2': ['clamp(2rem, 6vw, 3.75rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-3': ['clamp(1.5rem, 4vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        brand: '0 10px 30px -12px rgba(204, 0, 0, 0.4)',
        card: '0 4px 24px -8px rgba(17, 17, 17, 0.12)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('tailwindcss-animate')],
}

export default config
