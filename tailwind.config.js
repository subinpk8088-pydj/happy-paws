/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        lilac: "#F3EEFF",
        lilacDeep: "#E4DAFB",
        plum: "#2D1B4E",
        plumSoft: "#5B4A7A",
        peach: "#FF8A65",
        peachDeep: "#F2704A",
        mint: "#7ED9C0",
      },
      fontFamily: {
        display: ["'Fredoka'", "sans-serif"],
        body: ["'Nunito'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
