/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F7F7FF',
        surface: '#FFFFFF',
        ink: '#14132B',
        muted: '#55546E',
        accent: '#27187E',
        border: '#E2E2F0',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        page: '1100px',
      },
      borderRadius: {
        card: '8px',
      },
    },
  },
  plugins: [],
};
