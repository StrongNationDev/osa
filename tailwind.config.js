/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
        navy: '#0b1f33',
        cyan: '#19c7b8',
        mist: '#eef5f4',
        cream: '#f7f4ec',
        'cream-soft': '#fbf9f3',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px rgba(7, 17, 31, 0.08)',
      },
    },
  },
  plugins: [],
}
