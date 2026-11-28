/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        fsm: {
          dark: '#102f32',
          darker: '#0a1f21',
          borderDark: '#2e514e',
          canvas: '#f2f0e8',
          card: '#fbfaf5',
          cardHover: '#f5f6ed',
          teal: '#1f786f',
          tealHover: '#175e57',
          tealLight: '#dbeee5',
          lime: '#bef264',
          limeHover: '#a3e635',
          border: '#d6ded7',
          borderLight: '#e3e9e2',
          text: '#16292e',
          muted: '#496668',
          subtle: '#71817e',
          warningBg: '#f7edc9',
          warningText: '#946c1d',
          dangerBg: '#f8dfd6',
          dangerText: '#b54f3d',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
