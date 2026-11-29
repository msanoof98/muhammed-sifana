import type { Config } from 'tailwindcss';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blush-parchment': '#FDF6F4',
        'watercolor-rose': '#F6D6DA',
        'gold-primary': '#C59B48',
        'gold-highlight': '#E6C782',
        'gold-shadow': '#8A651E',
        'rose-deep': '#C74368',
        'rose-soft': '#E989A1',
        'olive-deep': '#475842',
        'burgundy-primary': '#3B1820',
        'burgundy-muted': '#6E474F',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        garamond: ['"EB Garamond"', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'candlelight': '0 16px 36px -10px rgba(59, 24, 32, 0.08), 0 2px 8px rgba(197, 155, 72, 0.12)',
        'folio': '0 25px 60px -15px rgba(59, 24, 32, 0.12), 0 0 0 1px rgba(197, 155, 72, 0.25)',
      }
    },
  },
  plugins: [],
} satisfies Config;

