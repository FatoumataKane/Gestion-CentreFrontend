/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6", // bleu
        accent: "#F59E0B",  // orange
        dark: "#111827",    // gris foncé pour texte
      },
    },
  },
  plugins: [],
};
