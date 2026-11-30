/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm parchment / museum palette
        ink: {
          50: '#f6f4f0',
          100: '#ece8e0',
          200: '#d9d2c5',
          300: '#bdb19c',
          400: '#9c8c70',
          500: '#7d6b52',
          600: '#64543f',
          700: '#4a3d2e',
          800: '#312820',
          900: '#1d1813',
          950: '#110e0a',
        },
        accent: {
          50: '#fbf3ee',
          100: '#f3e1d3',
          200: '#e6c2a8',
          300: '#d69d78',
          400: '#c67a52',
          500: '#b25f3a',
          600: '#964a2c',
          700: '#783924',
          800: '#5c2e1f',
          900: '#3f211a',
        },
        gold: {
          400: '#d4b878',
          500: '#c4a45c',
          600: '#a38442',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'ultrawide': '0.3em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'line-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 1.4s ease forwards',
        'slow-zoom': 'slow-zoom 20s ease-out forwards',
        'line-grow': 'line-grow 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
