module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Anek Malayalam"', 'Gayathri', 'Manjari', 'Nunito', 'sans-serif'],
        malayalam: ['"Anek Malayalam"', 'Gayathri', 'Manjari', 'sans-serif'],
        chembakam: ['"Anek Malayalam"', 'Gayathri', 'sans-serif'],
      },
      colors: {
        'candy-purple': '#6352bd', // Fuchsia 500
        'candy-pink': '#ec4899',   // Pink 500
        'candy-blue': '#3766ae',   // Blue 500
        'candy-green': '#168064',  // Green 500
        'candy-yellow': '#a66a06', // Yellow 500
        'candy-red': '#ef4444',    // Red 500
        'candy-orange': '#f97316', // Orange 500
        // Specific Lands (Vibrant)
        'land-maths': '#fbbf24', // Amber
        'land-malayalam': '#84cc16', // Lime
        'land-english': '#6366f1', // Indigo
        'land-evs': '#10b981', // Emerald
        'land-gk': '#f43f5e', // Rose
      },
      boxShadow: {
        'cartoon': '0 5px 18px rgba(44,51,87,.10)',
        'cartoon-sm': '0 3px 0 0 rgba(0,0,0,0.2)',
        'cartoon-lg': '0 10px 32px rgba(44,51,87,.12)',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'bounce-Gentle': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
