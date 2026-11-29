/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        /* Igloo.inc Glacial Brutalist-Minimalism Semantic Tokens */
        surface: {
          bg: 'var(--bg)',
          elevated: 'var(--bg-elevated)',
          card: 'var(--card)',
          subtle: 'var(--surface-subtle)',
        },
        ink: {
          primary: 'var(--text)',
          muted: 'var(--muted)',
        },
        glacial: {
          charcoal: '#0E1116',
          slate: '#181D24',
          frost: '#9BA8B4',
          mist: '#B8C4CF',
          ice: '#F0F4F8',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
        },
        status: {
          green: 'var(--status-green)',
          amber: 'var(--status-amber)',
          red: 'var(--status-red)',
        },
        /* Legacy aliases remapped cleanly to rich obsidian slate + sapphire blue */
        navy: { 950: '#0B0F17', 900: '#141B28', 800: '#1C2536', 700: '#2A364D' },
        electric: { 400: '#60A5FA', 500: '#3B82F6', 600: '#2563EB' },
        tealaccent: { 400: '#34D399', 500: '#10B981' },
      },
      borderRadius: {
        '3xl': '0.75rem', /* Crisp architectural brutalist-minimal corners */
      },
      transitionTimingFunction: {
        igloo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        apple: '0 8px 32px -8px rgba(14, 17, 22, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
        'apple-dark': '0 16px 48px -12px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(240, 244, 248, 0.08)',
        'apple-hover': '0 20px 56px -12px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(184, 196, 207, 0.28)',
      },
    },
  },
  plugins: [],
};
