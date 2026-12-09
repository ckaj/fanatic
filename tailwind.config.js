/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        sans: ['Nunito Sans', 'sans-serif'],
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