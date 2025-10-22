/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#FFF5F0',
          100: '#FFE8DD',
          200: '#FFD1BB',
          300: '#FFB899',
          400: '#FF9F77',
          500: '#FF8655',
          600: '#E66B3D',
          700: '#CC5025',
        },
        mint: {
          50: '#F0FDF9',
          100: '#CCFBEF',
          200: '#99F6E0',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
        },
      },
    },
  },
  plugins: [],
};
