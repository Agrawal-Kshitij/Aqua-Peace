/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#0B4F8C',
        secondary: '#3ABEF9',
        accent: '#D4AF37',
        brand: {
          dark: '#0B4F8C',
          light: '#E8F4FB',
          50: '#F0F7FC',
          100: '#E8F4FB',
          200: '#C5DDF3',
          300: '#A2C6EB',
          400: '#3ABEF9',
          500: '#1E90FF',
          600: '#0B4F8C',
          700: '#082D52',
          800: '#051A30',
        },
        gold: '#D4AF37',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(11, 79, 140, 0.15)',
        premium: '0 25px 50px -12px rgba(11, 79, 140, 0.2)',
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
      },
      backdropBlur: {
        glass: '10px',
      },
    },
  },
  plugins: [],
};
