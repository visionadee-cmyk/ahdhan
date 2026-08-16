export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        dhivehi: ['Dhivehi', 'Noto Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'hero-glass': 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.25), transparent 40%), linear-gradient(180deg, rgba(30, 27, 75, 0.9), rgba(30, 27, 75, 0.6))',
      },
      colors: {
        brand: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95'
        }
      }
    },
  },
  plugins: [],
};
