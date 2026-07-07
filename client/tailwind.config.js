/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fdf8f0',
          100: '#f9edd9',
          200: '#f2d9b0',
          300: '#e9c085',
          400: '#dda35c',
          500: '#d48a3c',
          600: '#c57331',
          700: '#a45a2b',
          800: '#844929',
          900: '#6c3d24'
        },
        olive: {
          50: '#f4f7ed',
          100: '#e6eed2',
          200: '#cddfa8',
          300: '#aeca76',
          400: '#8fb34e',
          500: '#6f9638',
          600: '#55782b',
          700: '#415d23',
          800: '#364a20',
          900: '#2e3f1e'
        },
        terracotta: {
          50: '#fcf4ef',
          100: '#f8e5d9',
          200: '#f0c9b3',
          300: '#e6a583',
          400: '#db7d54',
          500: '#d26133',
          600: '#c34f28',
          700: '#a23d23',
          800: '#823422',
          900: '#692e1e'
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#d4a843',
          600: '#b08a36',
          700: '#8c6e2a',
          800: '#6d5320',
          900: '#5a441b'
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        arabic: ['Noto Naskh Arabic', 'serif']
      },
      backgroundImage: {
        'hero-pattern': "url('/images/hero-bg.jpg')",
        'pattern-dots': "url('/images/dot-pattern.png')"
      }
    }
  },
  plugins: []
};
