
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        agrixGreen: '#a3e635',
        agrixAmber: '#fbbf24',
        agrixBlue: '#3b82f6',
      }
    }
  },
  plugins: [],
}
