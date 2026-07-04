/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#F9F7F3',
          200: '#F3EFE8',
        },
        sage: {
          DEFAULT: '#6B7F6A',
          light: '#8A9E89',
          muted: '#A8B5A0',
        },
        olive: {
          DEFAULT: '#5C6B4F',
          dark: '#3D4A35',
        },
        earth: {
          DEFAULT: '#8B7355',
          light: '#A69076',
          dark: '#6B5740',
          deep: '#3F4A38',
        },
        terracotta: {
          DEFAULT: '#B8734A',
          muted: '#C4906E',
          soft: '#D4A88A',
        },
        gold: {
          DEFAULT: '#C4A962',
          muted: '#D4C08A',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Libre Franklin', 'system-ui', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      animation: {
        'fade-up': 'fadeUp 1.2s ease-out forwards',
        'fade-in': 'fadeIn 1.5s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
