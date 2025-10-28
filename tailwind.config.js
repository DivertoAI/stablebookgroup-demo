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
        primary: {
          DEFAULT: '#1e3a8a', // Navy blue
          dark: '#1e40af',
        },
        secondary: {
          DEFAULT: '#6b7280', // Warm gray
        },
        accent: {
          DEFAULT: '#f59e0b', // Gold/warm orange
        },
      },
    },
  },
  plugins: [],
}
