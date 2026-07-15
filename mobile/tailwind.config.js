/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0A0A0B',
          light: '#1A1A1E',
          lighter: '#2A2A32'
        },
        snow: {
          DEFAULT: '#FFFFFF',
          muted: '#8A8A93'
        },
        brand: {
          primary: '#5E5CE6', // Premium Indigo
          secondary: '#32D74B', // Success Green
          accent: '#FF9F0A' // Warning Orange
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)'
        }
      },
      fontFamily: {
        sans: ['System', 'sans-serif'], // Relies on system fonts (San Francisco/Roboto) for clean Apple feel
      },
      borderWidth: {
        hairline: '0.5px'
      }
    },
  },
  plugins: [],
}
