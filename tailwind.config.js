/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#2dc46a',
          primarySoft: '#e6f9ef',
          accent: '#626ccc',
          background: '#f5fdf9',
          text: '#022c22',
        },
      },
      fontFamily: {
        iran: ['IRANSansXRegular'],
      },
    },
  },
  plugins: [],
};
