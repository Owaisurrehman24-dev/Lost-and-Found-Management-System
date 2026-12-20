/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Primary blue scale (buttons, links, accents)
        brand: {
          50: '#eef5ff',
          100: '#dbe9ff',
          200: '#bcd6ff',
          300: '#8fb9ff',
          400: '#5c94f7',
          500: '#2f6fe8',
          600: '#1a56d6',
          700: '#1546ad',
        },
        // Dark navy used by the dashboard sidebar
        navy: {
          600: '#173a94',
          700: '#12308a',
          800: '#0b2266',
          900: '#071a4d',
        },
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(21, 70, 173, 0.25)',
        card: '0 4px 18px -6px rgba(21, 70, 173, 0.18)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
