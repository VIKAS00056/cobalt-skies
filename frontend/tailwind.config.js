/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Swiss Neo-Brutalist Festival Design System — "Cobalt Paper & Ink"
        swiss: {
          paper: '#F4F1EA',
          'paper-2': '#EAE5DA',
          'paper-light': '#FBF9F4',
          ink: '#0B0B0E',
          'ink-soft': '#1A1A1F',
          muted: '#4A4945',
          subtle: '#6E6C65',
          rule: '#1C1C20',
          cobalt: '#0B3EFF',
          'cobalt-dark': '#0027B3',
          'cobalt-soft': '#DCE3FF',
          acid: '#D6FF3F',
          signal: '#E03C28',
        },
      },
      fontFamily: {
        poster: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        editorial: ['Instrument Serif', 'Georgia', 'serif'],
        ui: ['Instrument Sans', 'system-ui', 'sans-serif'],
        index: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'brutal-ink': '4px 4px 0 0 #0B0B0E',
        'brutal-ink-lg': '6px 6px 0 0 #0B0B0E',
        'brutal-cobalt': '4px 4px 0 0 #0B3EFF',
        'brutal-cobalt-lg': '6px 6px 0 0 #0B3EFF',
        'brutal-acid': '4px 4px 0 0 #D6FF3F',
        'brutal-paper': '4px 4px 0 0 #F4F1EA',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
