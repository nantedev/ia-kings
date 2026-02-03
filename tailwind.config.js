/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        "primary-red": "#EC1C24",
        "secondary-yellow": "#F2A900",
        "light-white": "#FFFFFF",
        "dark-black": "#2D2926",
        "accent-blue": "#004F9F",
        "background-beige": "#F5E6C8"
      },
    },
  },
  plugins: [],
}
