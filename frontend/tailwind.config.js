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
        brand: {
          50: '#f0fefe',
          100: '#dff8f8',
          200: '#b7f0f3',
          300: '#79dce3',
          400: '#36c2d3',
          500: '#12a8be',
          600: '#0f84a0',
          700: '#136a80',
          800: '#165665',
          900: '#154855',
        },
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(15, 132, 160, 0.28)',
      },
    },
  },
  plugins: [],
};
