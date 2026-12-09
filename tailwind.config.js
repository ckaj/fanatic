/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['DM Sans', 'sans-serif'],
        sans: ['Nunito Sans', 'sans-serif'],
        logo: ['Special Elite', 'cursive'],
      },
      colors: {
        accent: '#FFE100',
        background: '#FFBD00',
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["black", "dark", "cupcake", "bumblebee", "luxury"], // témata, která chceš používat
  },
} 