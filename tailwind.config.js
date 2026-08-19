/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#F5F1E8',
        clay: '#3B2E22',
        terracotta: '#C1652F',
        gold: '#B08040',
        cream: '#FFF9F0',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
