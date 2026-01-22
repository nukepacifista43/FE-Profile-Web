/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hinca-blue': '#003286',
        'hinca-yellow': '#F2B705', // Warna kotak & button
        'hinca-yellow-nav': '#FFB703', // Warna border bottom navbar
        'hinca-gray-box': '#D9D9D9',
        'bg-light': '#F4F6FB',
      },
      fontFamily: {
        'lexend': ['Lexend', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'vietnam': ['Be Vietnam Pro', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0px 4px 4px rgba(0, 0, 0, 0.25)',
      }
    },
  },
  plugins: [],
}