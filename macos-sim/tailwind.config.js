/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'macos-blue': '#007AFF',
        'macos-gray': '#8E8E93',
        'macos-dark': '#1C1C1E',
        'macos-darker': '#000000',
        'macos-light': '#F2F2F7',
        'dock-bg': 'rgba(255, 255, 255, 0.2)',
        'window-bg': 'rgba(255, 255, 255, 0.85)',
        'menu-bg': 'rgba(255, 255, 255, 0.7)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'dock-bounce': 'dockBounce 0.3s ease-out',
        'window-open': 'windowOpen 0.2s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        dockBounce: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
        },
        windowOpen: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
