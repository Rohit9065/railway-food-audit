/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        rail: {
          dark: "#0b1b2b",
          navy: "#132c4a",
          blue: "#1d4ed8",
          orange: "#ea580c",
          amber: "#d97706",
          light: "#f8fafc",
          surface: "#ffffff",
          border: "#e2e8f0"
        }
      }
    }
  },
  plugins: []
};
