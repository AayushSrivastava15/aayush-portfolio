import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        surface: '#0A0A0A',
        elevated: '#111111',
        accent: '#8B5CF6',
        'accent-soft': '#A78BFA',
        ink: '#F5F5F5',
        muted: '#929292',
        hairline: 'rgba(255, 255, 255, 0.10)',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderColor: {
        hairline: 'rgba(255, 255, 255, 0.10)',
      },
      letterSpacing: {
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
};

export default config;
