import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#fcfcfd",
        panel: "#ffffff",
        panelSoft: "#f7f8fa",
        brand: "#a88146",
        ink: "#101317",
        muted: "#66707d",
        line: "#e8ecf1"
      },
      boxShadow: {
        premium: "0 12px 34px rgba(16, 19, 23, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;
