/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'blue-deep': '#003366',
        'green-vivid': '#6CB42C', 
        'yellow-solar': '#FDB813',
        'gray-light': '#F5F5F5',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'bounce-gentle': 'bounce-gentle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        '3xl': '0 35px 60px -12px rgba(0, 0, 0, 0.25)',
        'blue': '0 25px 50px -12px rgba(0, 51, 102, 0.25)',
        'green': '0 25px 50px -12px rgba(108, 180, 44, 0.25)',
        'yellow': '0 25px 50px -12px rgba(253, 184, 19, 0.25)',
      },
      letterSpacing: {
        'wider': '0.1em',
        'widest': '0.2em',
      },
      lineHeight: {
        'relaxed': '1.6',
        'loose': '1.8',
      }
    },
  },
  plugins: [],
};