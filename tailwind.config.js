/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kenzo-red': '#E60000',
        'kenzo-black': '#1A1A1A',
        'kenzo-gray': '#E5E5E5',
        'kenzo-white': '#FFFFFF',
      },
      fontFamily: {
        'graphik': ['Graphik', 'sans-serif'],
      },
      spacing: {
        'header': '80px',
        'promo': '50px',
      },
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}
