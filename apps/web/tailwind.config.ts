import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1f6feb',
          50: '#e2eefd',
          100: '#c3dbfb',
          200: '#97c0f7',
          300: '#6aa5f2',
          400: '#3d8aee',
          500: '#1f6feb',
          600: '#1556be',
          700: '#0f3f8b',
          800: '#082758',
          900: '#021025'
        }
      }
    }
  },
  plugins: []
};

export default config;
