import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A0707", 900: "#0A0707", 800: "#120D0D", 700: "#1A1414" },
        line: "rgba(255,255,255,0.08)",
        flame: { DEFAULT: "#FF5A1F", 600: "#FF5A1F", 500: "#FF7A45", 400: "#FF9466" },
        mist: { DEFAULT: "#A8A29E", strong: "#E7E5E4" },
        live: "#22D3A8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { xl2: "1.25rem" },
      maxWidth: { content: "1200px" },
      keyframes: {
        pulseLive: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.35" } },
        riseIn: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseLive: "pulseLive 1.6s ease-in-out infinite",
        riseIn: "riseIn 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
