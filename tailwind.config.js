/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07070A',
        panel: '#131009',
        panel2: '#1B160D',
        bone: '#EFE8DA',
        bonedim: '#A9A296',
        brass: {
          DEFAULT: '#A9793C',
          light: '#D8B27A',
          dark: '#7C5A2C',
        },
        clay: '#8A4A3A',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        tightest2: '-0.04em',
      },
      boxShadow: {
        brass: '0 0 40px -10px rgba(169,121,60,0.45)',
      },
    },
  },
  plugins: [],
}
