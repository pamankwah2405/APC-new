/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#E2251D',
        'brand-black': '#1A1A1A',
        'brand-deep-gray': '#3A3A3A',
        'brand-light-gray': '#F5F5F5',
        'brand-white': '#FFFFFF',
        'accent-gold': '#F5A623',
        'accent-navy': '#0A1A2F',
      }
    },
  },
  plugins: [],
}
