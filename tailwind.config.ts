import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Named versions of the designer's palette. The hex values are unchanged.
      colors: {
        ink: {
          DEFAULT: "#1a1a1a",
          card: "#1e1e1c",
          nav: "#3a3a3a",
          body: "#3a3835",
          muted: "#5a5652",
          subtle: "#7a7672",
          faint: "#8a8680",
          soft: "#a8a8a8",
        },
        terracotta: {
          DEFAULT: "#C4714A",
          hover: "#b5603a",
          deep: "#a85c39",
          light: "#e8c4ad",
        },
        sand: {
          DEFAULT: "#EDEAE4",
          warm: "#EEE8DD",
        },
        stone: {
          DEFAULT: "#E2DED7",
          light: "#E8E4DE",
          line: "#d4cfc9",
        },
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
