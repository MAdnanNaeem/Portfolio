/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7c5cff',
        accent: '#22d3ee',
        background: {
          DEFAULT: '#fafafa',
          dark: '#07080d',
        },
        surface: {
          DEFAULT: '#ffffff',
          dark: '#10121b',
        },
        'surface-hover': {
          DEFAULT: '#f3f4f6',
          dark: '#161925',
        },
        border: {
          DEFAULT: 'rgba(17,24,39,0.08)',
          dark: 'rgba(255,255,255,0.08)',
        },
        ink: {
          DEFAULT: '#0f1115',
          dark: '#f4f4f6',
        },
        muted: {
          DEFAULT: '#5b6270',
          dark: '#9aa0ae',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7c5cff 0%, #22d3ee 100%)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
      },
      animation: {
        blob: 'blob 12s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}
