/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#07080d',
        surface: '#0f121d',
        accent: {
          DEFAULT: '#8b5cf6',
          light: '#a78bfa',
          glow: '#22d3ee',
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(139, 92, 246, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.07) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
