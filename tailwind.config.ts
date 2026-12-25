import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        // Preserve existing utility names across the portfolio and writing archive.
        emerald: {
          50: '#eef5ff',
          100: '#dbeafe',
          200: '#bed6ff',
          300: '#a9caff',
          400: '#8ebaff',
          500: '#407be0',
          600: '#2459bb',
          700: '#164ca7',
          800: '#143d84',
          900: '#16376b',
          950: '#102247',
        },
        zinc: {
          50: '#fffdf8',
          100: '#f3f4f6',
          200: '#dce0e5',
          300: '#c4cbd5',
          400: '#a6b4ca',
          500: '#596b82',
          600: '#45556b',
          700: '#32415b',
          800: '#25344d',
          900: '#142440',
          950: '#0d203f',
        },
        slate: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          850: '#1c1c1f',
          900: '#18181b',
          950: '#0a0a0c',
        },
        primary: { 400: '#8ebaff', 500: '#407be0', 600: '#2459bb' },
        accent: { 400: '#8ebaff', 500: '#407be0' },
      },
      animation: {
        blob: 'blob 7s infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        floaty: 'floaty 6s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
