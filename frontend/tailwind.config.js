/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef3f9',
          100: '#d4e0ee',
          200: '#a8c1dd',
          300: '#7da2cc',
          400: '#5184bb',
          500: '#3a6ba0',
          600: '#2d5480',
          700: '#1f3d61',
          800: '#0B1F3A',
          900: '#081729',
          950: '#050f1c',
        },
        gold: {
          50: '#fbf7e9',
          100: '#f6edc6',
          200: '#eedb8a',
          300: '#e6c94e',
          400: '#dcb333',
          500: '#C9A227',
          600: '#a8841e',
          700: '#826519',
          800: '#5d4813',
          900: '#3b2c0c',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 10px 40px -15px rgba(11, 31, 58, 0.25)',
        'premium-lg': '0 25px 60px -20px rgba(11, 31, 58, 0.35)',
        gold: '0 10px 40px -15px rgba(201, 162, 39, 0.4)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
