import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090D',
        surface: '#101118',
        elevated: '#171923',
        accent: '#8B5CF6',
        'accent-soft': '#C4B5FD',
        ink: '#E8EAF0',
        body: '#B8BCC8',
        muted: '#989DAE',
        hairline: 'rgba(255, 255, 255, 0.12)',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderColor: {
        hairline: 'rgba(255, 255, 255, 0.12)',
      },
      letterSpacing: {
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
};

export default config;
