import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        background: '#070708',
        surface: '#0b0b0e',
        ink: '#e7e7eb',
        muted: '#9ca0ad',
        accent: '#9ea4ff'
      },
      boxShadow: {
        glow: '0 0 40px rgba(158,164,255,0.2)'
      }
    }
  },
  plugins: []
};

export default config;
