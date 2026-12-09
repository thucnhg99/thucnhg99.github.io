import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: { raw: "(min-width: 640px), print" },
      md: { raw: "(min-width: 768px), print" },
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "ppt-h1": ["74px", { lineHeight: "1.06", letterSpacing: "-0.03em" }],
        "ppt-h2": ["46px", { lineHeight: "1.14", letterSpacing: "-0.025em" }],
        "ppt-h3": ["25px", { lineHeight: "1.26", letterSpacing: "-0.01em" }],
        "ppt-body": ["21px", { lineHeight: "1.5" }],
        "ppt-sm": ["19px", { lineHeight: "1.48" }],
        "ppt-eyebrow": ["17px", { lineHeight: "1.3", letterSpacing: "0.1em" }],
        "ppt-kpi": ["46px", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        "ppt-label": ["16px", { lineHeight: "1.3" }],
      },
    },
  },
  plugins: [],
};
export default config;
