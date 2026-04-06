/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1F3740',
          white: '#FFFFFF',
          teal: '#066D74',
          apricot: '#F4CFAE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 14px 42px rgba(31, 55, 64, 0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1F3740 0%, #066D74 60%, #1F3740 100%)',
      },
    },
  },
  plugins: [],
}

