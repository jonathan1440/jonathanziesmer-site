/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        background: '#F4F6F8',
        surface: '#E6EDF2',
        line: '#D3DCE3',
        ink: '#12171C',
        muted: '#3E4C59',
        accent: {
          DEFAULT: '#1E4D8C',
          dark: '#163968',
        },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"DM Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
};
