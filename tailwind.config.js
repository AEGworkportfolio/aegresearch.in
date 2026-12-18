
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          slate: '#334155',
          orange: '#FF6B35',
          peach: '#FFE5DB',
          blue: '#2563EB',
          crimson: '#A82020',
          maroon: '#580707',
        },
      },
      fontFamily: {
        heading: ['"Times New Roman"', 'Times', 'Georgia', 'serif'],
        serif: ['"Times New Roman"', 'Times', 'Georgia', 'serif'],
        body: ["Source Sans Pro", "sans-serif"],
      },
    },
  },
  plugins: [],
}