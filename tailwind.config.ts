import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef3f1',
          100: '#fde4df',
          200: '#fbc9c0',
          300: '#f4a093',
          400: '#e8685a',
          500: '#d63a2a',
          600: '#b92f21',
          700: '#96271b',
          800: '#7a2118',
          900: '#5c1a12'
        }
      },
      boxShadow: {
        soft: '0 20px 50px rgba(15,23,42,0.08)'
      }
    }
  },
  plugins: []
};

export default config;
