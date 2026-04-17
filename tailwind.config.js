
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
       fontFamily: {
      heading: ["Poppins", "sans-serif"],
      body: ["Source Sans Pro", "sans-serif"],
    },
    },
  },
  plugins: [],
}