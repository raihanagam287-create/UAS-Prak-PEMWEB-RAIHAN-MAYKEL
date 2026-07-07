/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EEF1E7',
        paperDark: '#E3E7D8',
        ink: '#24322B',
        inkFaint: '#5C6B5F',
        forest: '#35533F',
        forestDark: '#243B2C',
        brass: '#A9812C',
        brassLight: '#C9A24B',
        brick: '#8C3B33',
        line: '#C7CBB4',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'paper-texture':
          "repeating-linear-gradient(0deg, rgba(36,50,43,0.035) 0px, rgba(36,50,43,0.035) 1px, transparent 1px, transparent 28px)",
      },
    },
  },
  plugins: [],
}
