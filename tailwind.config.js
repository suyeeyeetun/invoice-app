/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    container: {
      center: true,
      // padding: {
      //   DEFAULT: '1rem',
      //   sm: '2rem',
      //   lg: '4rem',
      //   xl: '5rem',
      //   '2xl': '14rem',
      // },
    },
    fontFamily: {
      san: ["Roboto", "Roboto Condensed", "serif"],
    },
    extend: {},
  },
  plugins: [
    // require('flowbite/plugins'),
    require('daisyui'),
  ],
}

