/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#0F1B2D",     // texte et sections sombres
        brume: "#EEF1F6",   // fond clair
        cobalt: "#2A4BD7",  // couleur d'action
        citron: "#F2D65C",  // accent, utilisé avec parcimonie
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
