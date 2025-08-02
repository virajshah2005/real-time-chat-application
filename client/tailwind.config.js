/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        chat: {
          bg: '#0c0c0c',
          card: '#1a1a1a',
          border: '#2f3136',
          text: '#ffffff',
          muted: '#72767d',
        },
        discord: {
          primary: '#5865f2',
          secondary: '#4752c4',
          success: '#43b581',
          danger: '#f04747',
          warning: '#faa61a',
          gray: {
            50: '#f8f9fa',
            100: '#f1f2f4',
            200: '#e3e5e8',
            300: '#d4d7dc',
            400: '#b9bbbe',
            500: '#8e9297',
            600: '#72767d',
            700: '#4f545c',
            800: '#36393f',
            900: '#2f3136',
            950: '#202225',
          }
        }
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'pulse-slow': 'pulse-slow 2s infinite',
        'bounce-slow': 'bounce 1.5s infinite',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      fontFamily: {
        'discord': ['Whitney', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
} 