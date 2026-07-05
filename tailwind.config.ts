import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        tajawal: ['var(--font-tajawal)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#FFF8F0',
          100: '#FFECD6',
          200: '#FFD4A8',
          300: '#FFB870',
          400: '#FF9533',
          500: '#F07A00',
          600: '#D46100',
          700: '#A84A00',
          800: '#7C3700',
          900: '#502400',
        },
        surface: {
          light: '#FFFFFF',
          'light-alt': '#F7F5F2',
          dark: '#0A0A0A',
          'dark-alt': '#141414',
        },
      },
      keyframes: {
        floatOrb: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-20px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,15px) scale(0.9)' },
        },
        shimmerBar: {
          '0%, 100%': { backgroundPosition: '200% 0' },
          '50%': { backgroundPosition: '-200% 0' },
        },
        fadeInUp: {
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        floatOrb: 'floatOrb 8s ease-in-out infinite',
        shimmerBar: 'shimmerBar 3s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
      },
    },
  },
  plugins: [],
};

export default config;
