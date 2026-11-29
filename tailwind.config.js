/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-color": "#F9FAFB",
        "secondary-color": "#022940",
        "base-color": "#0C0C0C",
        "highlight-color": "#C0C0C0",
        "input-color": "##667085",
      },
    },
  },
  plugins: [],
};
