/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pink: { DEFAULT: '#f0a8b8', soft: '#fdf0f4' },
        mint: { DEFAULT: '#8cc8a8', soft: '#edf7f1' },
        gold: '#e8c878',
        skyblue: '#a8d0e8',
        coral: '#e8987a',
        lavender: '#c0a8d8',
        ink: { DEFAULT: '#4a3d3a', sub: '#a09890', muted: '#c8c0b8' },
        line: '#e8e0d8',
      },
    },
  },
  plugins: [],
}
