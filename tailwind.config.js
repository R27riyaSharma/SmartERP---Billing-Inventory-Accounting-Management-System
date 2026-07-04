/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tally: {
          bg: "#0d0e12",       # Retro deep dark Tally background
          dark: "#16181f",     # Slightly lighter dark background
          primary: "#00e676",  # Neon Green for active/accent highlights
          secondary: "#ffb300",# Amber/Gold for secondary highlights or keyboard hotkeys
          error: "#ff3d00",    # Tally red alert
          text: "#e0e0e0",     # Off-white text
          muted: "#757575",    # Grayed out keys / labels
          glass: "rgba(22, 24, 31, 0.75)"
        }
      },
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 15px rgba(0, 230, 118, 0.15)',
        'neon-strong': '0 0 25px rgba(0, 230, 118, 0.3)',
      }
    },
  },
  plugins: [],
}
