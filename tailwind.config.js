/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#6D28D9',
        cyan: '#06B6D4',
        lime: '#84CC16',
      },
      boxShadow: {
        glow: '0 0 0 3px rgba(109, 40, 217, 0.25)',
      },
      animation: {
        pulseSoft: 'pulseSoft 1.8s ease-in-out infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%,100%': { transform: 'scale(1)', opacity: 0.8 },
          '50%': { transform: 'scale(1.05)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
