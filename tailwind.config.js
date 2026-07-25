/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0E14',
          900: '#12151F',
          800: '#1B1F2C',
          700: '#262B3B',
        },
        parchment: {
          50: '#FBF9F6',
          100: '#F5F1EA',
          200: '#EAE3D6',
        },
        signal: {
          400: '#F0B152',
          500: '#E8A33D',
          600: '#C97F1F',
        },
        teal: {
          500: '#1F6F63',
          600: '#175A50',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(11, 14, 20, 0.15)',
      },
      keyframes: {
        draw: {
          '0%': { strokeDashoffset: '600' },
          '100%': { strokeDashoffset: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        draw: 'draw 2.2s ease-out forwards',
        fadeUp: 'fadeUp 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
};
