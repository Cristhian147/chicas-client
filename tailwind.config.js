/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          'pink': '#ff6b9d',
          'purple': '#8b5a9b',
          'dark-purple': '#4a2c56',
          'lavender': '#b68de0',
          'blue': '#47c3ff',
          'mint': '#52dfd4',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #ff6b9d 0%, #8b5a9b 50%, #4a2c56 100%)',
        'hero-gradient': 'linear-gradient(135deg, #ff6b9d 0%, #8b5a9b 100%)',
      },
    },
  },
  plugins: [],
}
