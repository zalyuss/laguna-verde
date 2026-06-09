import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Laguna Verde
        forest: "#1F3D2B", // verde pădure profund — titluri, footer
        sage: "#6B8E5A", // verde sage / oliv — accente
        mint: "#E8F0E3", // verde mentă deschis — fundaluri de secțiune
        cream: "#F7F4EC", // crem / ivory — fundal principal
        gold: "#C9A24B", // auriu cald — accente fine
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -12px rgba(31, 61, 43, 0.25)",
        card: "0 6px 28px -8px rgba(31, 61, 43, 0.18)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(10deg)" },
        },
        "fade-down": {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "bounce-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        "fade-down": "fade-down 0.3s ease-out",
        "bounce-slow": "bounce-slow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
