/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#050506',
          900: '#0a0a0c',
          850: '#101014',
          800: '#16161c',
          700: '#1e1e26',
          600: '#2a2a34',
        },
        gold: {
          300: '#f0d9a8',
          400: '#e6c687',
          500: '#d4a857',
          600: '#b88a3c',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Inter',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(212, 168, 87, 0.35)',
        card: '0 20px 60px -25px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'night-radial':
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,168,87,0.12), transparent 60%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
