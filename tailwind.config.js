/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      scale: {
        '102': '1.02',
      },
      colors: {
        primary: '#4F46E5',
        'fun-green': '#10B981',
        'fun-blue': '#3B82F6',
        'fun-pink': '#EC4899',
        'fun-yellow': '#FBBF24',
        'fun-purple': '#8B5CF6',
        'fun-red': '#EF4444',
        'fun-orange': '#F97316',
      },
      fontFamily: {
        comic: ['Comic Sans MS', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fly: {
          '0%': { transform: 'translateX(-100vw)' },
          '100%': { transform: 'translateX(100vw)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        sway: 'sway 3s ease-in-out infinite',
        wiggle: 'wiggle 1s ease-in-out infinite',
        'bounce-in': 'bounce-in 0.5s ease-out',
        confetti: 'confetti 2s ease-out forwards',
        shimmer: 'shimmer 2s infinite',
        fly: 'fly 15s linear infinite',
      },
    },
  },
  plugins: [],
}
