import path from "path";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#1F1D1B",
        surface: "rgba(255,255,255,0.10)",
        borderGlass: "rgba(255,255,255,0.22)",
        gold: "#D9B56D",
        goldLight: "#E8CF93",
        goldDark: "#B99248",
        textPrimary: "#FFFFFF",
        textSecondary: "rgba(255,255,255,0.72)",
        textMuted: "rgba(255,255,255,0.55)",
        panel: "rgba(25,25,25,0.18)",
      },
      boxShadow: {
        glass: "0 8px 30px rgba(0, 0, 0, 0.18)",
        glow: "0 10px 35px rgba(217, 181, 109, 0.25)",
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    }
  },
  plugins: []
};
