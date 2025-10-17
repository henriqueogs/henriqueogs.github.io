/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary-color)',
        'primary-light': 'var(--primary-light)',
        secondary: 'var(--secondary-color)',
        accent: 'var(--accent-color)',
        background: 'var(--background-color)',
        card: 'var(--card-color)',
        text: 'var(--text-color)',
        'text-muted': 'var(--text-muted)',
        border: 'var(--border-color)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
