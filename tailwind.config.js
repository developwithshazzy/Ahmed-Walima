/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDFB',
          100: '#FBF8F3',
          200: '#EFF4F9',
          300: '#E2ECF5',
        },
        powder: {
          light: '#BDD1E2',
          DEFAULT: '#96AFC8',
          dark: '#7391B0',
        },
        ivory: {
          DEFAULT: '#FBF8F3',
          warm: '#F6F1E9',
        },
        champagne: {
          light: '#F3EBD8',
          DEFAULT: '#D2B26D',
          dark: '#B59249',
        },
        gold: {
          light: '#EDE0B8',
          DEFAULT: '#D2B26D',
          deep: '#B59249',
          dark: '#8E6E2E',
        },
        brown: {
          light: '#62768A',
          DEFAULT: '#3B4C5D',
          dark: '#2B3A49',
          deep: '#1E2A36',
        },
        slatewalima: {
          light: '#62768A',
          DEFAULT: '#3B4C5D',
          dark: '#2B3A49',
          deep: '#1B2632',
        },
      },
      fontFamily: {
        cinzel: ['"Cinzel Decorative"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        allura: ['"Allura"', 'cursive'],
        body: ['"Lora"', 'serif'],
        amiri: ['"Amiri"', 'serif'],
      },
      boxShadow: {
        'emboss': 'inset 1px 1px 2px rgba(255, 255, 255, 0.8), inset -1px -1px 2px rgba(59, 76, 93, 0.14)',
        'emboss-deep': 'inset 2px 2px 4px rgba(255, 255, 255, 0.85), inset -2px -2px 4px rgba(59, 76, 93, 0.22)',
        'gold-glow': '0 0 20px rgba(210, 178, 109, 0.35)',
        'paper': '0 10px 30px -5px rgba(59, 76, 93, 0.14), 0 4px 6px -2px rgba(59, 76, 93, 0.06)',
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(135deg, #D2B26D 0%, #EDE0B8 50%, #D2B26D 100%)',
        'gold-gradient': 'linear-gradient(45deg, #B59249 0%, #D2B26D 50%, #B59249 100%)',
      },
    },
  },
  plugins: [],
}

