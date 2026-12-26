/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Parkinsans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        obsidian: '#051F17',
        pine: '#0B3527',
        alabaster: '#FFFFFF',
        linen: '#F4F7F5',
        emeraldLux: '#059669',
        gold: '#10B981',
        goldLight: '#34D399',
      },
    },
  },
  plugins: [],
};
