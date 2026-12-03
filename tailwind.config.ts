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
        navy: "#101B32",
        ink: "#09132D",
        "accent-dark": "#AD4808",
        "on-dark": "#E2E8F0",
        control: "#69778B",
        accent: "#FF851C",
        cream: "#F5F4EF",
        sand: "#F1EEE8",
        stone: "#E9E6DF",
        slate: "#283548",
        muted: "#526074",
        paper: "#F5F4EF",
        line: "#D8DCE2",
        whatsapp: "#169248",
        error: "#B42318",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      maxWidth: {
        site: "1320px",
      },
      borderRadius: {
        card: "20px",
        panel: "28px",
      },
      spacing: {
        gutter: "clamp(20px,4vw,48px)",
        section: "clamp(80px,10vw,140px)",
      },
    },
  },
  plugins: [],
};

export default config;
