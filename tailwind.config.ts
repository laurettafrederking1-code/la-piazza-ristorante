import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background:      '#FDFAF4',
        'primary-green': '#3A6B4A',
        'accent-gold':   '#C8992A',
        'text-dark':     '#1C1C1A',
        'text-muted':    '#6B6B5E',
        'red-accent':    '#B83232',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
        lato:     ['var(--font-lato)',     'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
