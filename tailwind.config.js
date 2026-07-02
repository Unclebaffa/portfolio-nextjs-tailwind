/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./constants/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class', // support class-based dark mode
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#030712',      // Deep dark slate/grey (primary background)
          card: '#0b0f19',      // Slightly lighter slate/grey (cards/sections)
          light: '#ffffff'      // Light background fallback
        },
        text: {
          primary: '#f4f4f5',   // Off-white zinc-100 (primary readable text)
          secondary: '#a1a1aa', // Muted zinc-400 (secondary descriptions)
          dark: '#0f172a'       // Dark text for light mode fallback
        },
        accent: {
          DEFAULT: '#22d3ee',   // Sharp electric cyan-400 (highlights, links)
          hover: '#67e8f9',     // Hover cyan-300
          glow: 'rgba(34, 211, 238, 0.15)' // Semi-transparent glow for shadows
        },
        border: {
          dark: '#1e293b'       // slate-800 border
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
