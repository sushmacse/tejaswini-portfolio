/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        charcoal: '#1B1D20',
        elevated: '#222426',
        hoverSurface: '#292B2E',
        cement: '#A7A9AC',
        cementLight: '#B8BABD',
        softWhite: '#F1F1F1',
        mutedGray: '#92959C',
        hairline: '#303030',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', '"Manrope"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -15px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
};
