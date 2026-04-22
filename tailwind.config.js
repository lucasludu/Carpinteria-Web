/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,css}",
  ],
  theme: {
    extend: {
      colors: {
        oak: {
          50: '#FAF9F6',
          100: '#F5F2EA',
          200: '#E6DFC9',
          300: '#D4C9A3',
          400: '#B8A36E',
          500: '#A18D5C',
          600: '#8A784E',
          700: '#6B5D3D',
          800: '#4D422C',
          900: '#2E271A',
        },
        charcoal: '#1A1A1A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
