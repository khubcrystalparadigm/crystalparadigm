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
        background: "#ffffff",
        "background-soft": "#f7f8ff",
        surface: "rgba(255, 255, 255, 0.78)",
        "surface-solid": "#ffffff",
        border: "rgba(36, 45, 80, 0.12)",
        "text-primary": "#070b24",
        "text-secondary": "#4d5675",
        "text-muted": "#7b84a0",
        primary: "#4237ff",
        "primary-soft": "#6a5cff",
        "primary-glow": "rgba(66, 55, 255, 0.22)",
        "blue-glow": "rgba(65, 132, 255, 0.22)",
        "violet-glow": "rgba(135, 96, 255, 0.25)",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "24px",
        "card-sm": "20px",
        button: "14px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(36, 45, 80, 0.08)",
        "card-hover": "0 12px 40px rgba(66, 55, 255, 0.15)",
        "glow-sm": "0 0 20px rgba(66, 55, 255, 0.15)",
        "glow-md": "0 0 40px rgba(66, 55, 255, 0.22)",
        "button-glow": "0 4px 20px rgba(66, 55, 255, 0.3)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "orbit": "orbit 20s linear infinite",
        "orbit-reverse": "orbit-reverse 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(-6px) rotate(-1deg)" },
          "50%": { transform: "translateY(6px) rotate(1deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "orbit-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
