module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff5f0",
          100: "#ffe6d3",
          500: "#ff7a00",
          700: "#e86a00"
        },
        bg: "#0b0b0d",
        panel: "#0f1113"
      }
    }
  },
  plugins: []
};
