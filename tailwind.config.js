/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alluri: {
          saffron: '#FF6F00',
          amber: '#FF9E1B',
          gold: '#FFD700',
          forest: '#134E27',
          deepgreen: '#0F3E20',
          emerald: '#10B981',
          navy: '#0B192C',
          midnight: '#050D1A',
          teal: '#0E7490',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-saffron': '0 0 25px rgba(255, 111, 0, 0.35)',
        'glow-emerald': '0 0 25px rgba(16, 185, 129, 0.35)',
        'glow-gold': '0 0 25px rgba(255, 215, 0, 0.35)',
      }
    },
  },
  plugins: [],
}
