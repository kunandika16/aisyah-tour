/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandPurple: {
          50: '#f5ecf8',
          100: '#ead8f1',
          200: '#d7b2e3',
          300: '#c48cd5',
          400: '#a35fc0',
          500: '#80298f',
          600: '#6f237b',
          700: '#5c1d65',
          800: '#4a1750',
          900: '#38113b',
          DEFAULT: '#80298F',
        },
        brandGold: {
          50: '#f8f3e3',
          100: '#efe2bc',
          200: '#e4d094',
          300: '#d7bc6a',
          400: '#cda94b',
          500: '#b89b2e',
          600: '#9c8026',
          700: '#7f641d',
          800: '#634a14',
          900: '#46320c',
          DEFAULT: '#B89B2E',
        },
        gold: {
          50: '#f8f3e3',
          100: '#efe2bc',
          200: '#e4d094',
          300: '#d7bc6a',
          400: '#cda94b',
          500: '#b89b2e',
          600: '#9c8026',
          700: '#7f641d',
          800: '#634a14',
          900: '#46320c',
          DEFAULT: '#B89B2E',
        },
        brandBlack: '#000000',
        brandWhite: '#FFFFFF',
      },
      fontFamily: {
        'arabic': ['Noto Naskh Arabic', 'serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'fade-in-left': 'fadeInLeft 0.6s ease-out',
        'fade-in-right': 'fadeInRight 0.6s ease-out',
        'slide-in-up': 'slideInUp 0.8s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInUp: {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
