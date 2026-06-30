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
        'brand-blue': '#1a3a5c',
        'brand-blue-dark': '#0f2540',
        'brand-blue-light': '#2d5a8e',
        'brand-green': '#006a4e',
        'brand-green-light': '#2ea06b',
        'brand-orange': '#e8620a',
        'brand-gray': '#4a5568',
        'brand-light': '#f7f9fc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
