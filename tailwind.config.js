/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mystical: {
          purple: '#2d1b69',
          dark: '#0f0c29',
          gold: '#f4d03f',
          silver: '#bdc3c7',
          blue: '#1a237e',
        }
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'cormorant': ['Cormorant Garamond', 'serif'],
      },
      backgroundImage: {
        'star-pattern': "url('/images/stars.png')",
        'mystic-gradient': 'linear-gradient(135deg, #0f0c29 0%, #2d1b69 50%, #1a237e 100%)',
      }
    },
  },
  plugins: [],
}