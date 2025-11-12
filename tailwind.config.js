/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f8c8dc',
        secondary: '#d4a5c0',
        accent: '#b76e79',
        dark: '#333',
        light: '#f9f9f9',
      },
    },
  },
  plugins: [],
}