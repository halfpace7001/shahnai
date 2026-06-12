/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D5C3A',
          50: '#E8F5EE',
          100: '#C5E5D3',
          200: '#9FD2B8',
          300: '#78BF9C',
          400: '#51AC81',
          500: '#2B9966',
          600: '#0D5C3A',
          700: '#0A4A2E',
          800: '#073823',
          900: '#042517',
        },
        gold: {
          DEFAULT: '#D4A017',
          50: '#FDF6E3',
          100: '#FAE9B9',
          200: '#F5D880',
          300: '#EFC948',
          400: '#E8BB1F',
          500: '#D4A017',
          600: '#A87C11',
          700: '#7C590C',
          800: '#503806',
          900: '#241901',
        },
        accent: {
          DEFAULT: '#FF8C00',
          50: '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#FF8C00',
          600: '#E65100',
        },
        cream: '#FFF8F0',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0D5C3A 0%, #1a8c5c 50%, #0D5C3A 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4A017 0%, #F5D880 50%, #D4A017 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
