/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./components/**/*.{js,ts,tsx}", "./app/**/*.{js,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        background: "#e1e0e1",
        text: "#7529bf",
        border: "#dddddd",
        white: "#ffffff",
        textLight: "#999999",
        card: "#f5bcfe",
        orange: "#f2561a",
        shadow: "#000000",
      },
    },
  },
  plugins: [],
};
