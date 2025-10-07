/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kecblue: {
          DEFAULT: '#002147',
          dark: '#00112b',
        },
        kecgold: {
          DEFAULT: '#FFD700',
          dark: '#e6be00',
        },
      },
      gradientColorStops: {
        kecblue: '#002147',
        kecgold: '#FFD700',
      },
    },
  },
  plugins: [],
};
