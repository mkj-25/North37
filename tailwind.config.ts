import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mustard:       "#E8B923",
        "mustard-light": "#F5CE5A",
        "mustard-dark": "#C49A10",
        "brown-deep":  "#5A2E0C",
        "brown-mid":   "#7A3D12",
        "brown-light": "#A0522D",
        "matte-black": "#0E0C09",
        "near-black":  "#111111",
        "rustic-red":  "#C0392B",
        "warm-orange": "#E07B2A",
        cream:         "#F5EDD6",
        "cream-dark":  "#E8D9B5",
        "off-white":   "#FAF3E0",
      },
      fontFamily: {
        teko:       ["var(--font-teko)", "sans-serif"],
        baloo:      ["var(--font-baloo)", "sans-serif"],
        hind:       ["var(--font-hind)", "sans-serif"],
        modak:      ["var(--font-modak)", "cursive"],
        devanagari: ["var(--font-devanagari)", "sans-serif"],
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.55" },
        },
        float: {
          "0%":   { transform: "translateY(0px)", opacity: "0" },
          "20%":  { opacity: "1" },
          "80%":  { opacity: "0.6" },
          "100%": { transform: "translateY(-120px)", opacity: "0" },
        },
        "bounce-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        "slide-up": {
          "0%":   { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)",    opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        flicker:      "flicker 2s ease-in-out infinite alternate",
        float:        "float 5s ease-in-out infinite",
        "bounce-slow": "bounce-slow 2s ease-in-out infinite",
        "slide-up":   "slide-up 0.5s ease forwards",
        shimmer:      "shimmer 3s linear infinite",
      },
      backgroundImage: {
        "mustard-gradient": "linear-gradient(135deg, #E8B923, #C49A10)",
        "dark-gradient":    "linear-gradient(135deg, #1A1208, #2A1A08)",
      },
    },
  },
  plugins: [],
};

export default config;
