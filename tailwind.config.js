/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        lilac: "#F5F0FF",
        lilacDeep: "#E6DCFD",
        plum: "#261642",
        plumSoft: "#5E4D7D",
        peach: "#FF855E",
        peachDeep: "#F0683E",
        mint: "#78D8BE",
      },
      fontFamily: {
        display: ["'Fredoka'", "sans-serif"],
        body: ["'Nunito'", "sans-serif"],
      },
      boxShadow: {
        pastel: "0 20px 50px -15px rgba(38, 22, 66, 0.08)",
        glow: "0 12px 30px -6px rgba(255, 133, 94, 0.38)",
      },
    },
  },
  plugins: [],
};