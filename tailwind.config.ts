import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // One soft blue, from pale grounds (50) to the footer (800).
        brand: { DEFAULT: "#2B62A8", 50: "#E8F0FA", 700: "#234F88", 800: "#1D3F6C" },
        mist: "#F3F7FC",
        sand: "#F6F2E9", // label warnings only
        line: "#D3DEEB",
        ink: "#1E2731",
        slate: { DEFAULT: "#55606E" },
        danger: { DEFAULT: "#9B2C25", 50: "#FAF1F0" },
      },
      fontFamily: {
        sans: [
          // Script-specific files first; Latin last because it carries the Arial fallback
          "var(--font-anek-latin-ext)",
          "var(--font-anek-devanagari)",
          "var(--font-anek-latin)",
          // Chinese comes from the visitor's device
          '"PingFang SC"',
          '"Noto Sans SC"',
          '"Microsoft YaHei"',
          '"Kohinoor Devanagari"',
          '"Nirmala UI"',
          "system-ui",
          "sans-serif",
        ],
      },
      borderRadius: { sign: "6px" },
      boxShadow: { menu: "0 8px 24px -8px rgba(30,39,49,0.18)" },
    },
  },
  plugins: [],
};

export default config;
