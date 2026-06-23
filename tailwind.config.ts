import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        clinic: "#2E7D4F",
        "clinic-d": "#1F5E3A",
        deep: "#1B4D32",
        butter: "#FBF6EC",
        "butter-d": "#F2E9D3",
        apricot: "#E8915B",
        "apricot-d": "#D17640",
        soft: "#E6EFE7",
        ink: "#2A2A26",
        line: "#E2D9C5",
        muted: "#6E7368",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        eyebrow: ["0.72rem", { lineHeight: "1.4", letterSpacing: "0.24em" }],
      },
      maxWidth: {
        content: "1180px",
      },
      borderRadius: {
        card: "18px",
      },
      boxShadow: {
        soft: "0 6px 22px rgba(27,77,50,0.10)",
        lift: "0 30px 70px -34px rgba(27,77,50,0.40)",
        ring: "0 0 0 1px rgba(46,125,79,0.18)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.4)", opacity: "0.25" },
        },
        sweep: {
          "0%": { transform: "rotate(-90deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
      animation: {
        breathe: "breathe 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
