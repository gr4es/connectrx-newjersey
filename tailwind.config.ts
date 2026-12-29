import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // One soft blue, from pale grounds (50) to the footer (800).
        brand: { DEFAULT: "#2B62A8", 50: "#E8F0FA", 200: "#BFD3EC", 700: "#234F88", 800: "#1D3F6C" },
        mist: "#F3F7FC",
        sand: "#F6F2E9", // label warnings only
        line: "#D3DEEB",
        ink: "#1E2731",
        slate: { DEFAULT: "#55606E" },
        danger: { DEFAULT: "#9B2C25", 50: "#FAF1F0" },
      },
      fontFamily: {
        sans: [
          // Devanagari only covers its own characters, so everything else falls to Inter
          "var(--font-anek-devanagari)",
          "var(--font-inter)",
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
      borderRadius: { card: "24px" },
      boxShadow: {
        card: "0 1px 2px rgba(29,63,108,0.05), 0 10px 28px -14px rgba(29,63,108,0.22)",
        menu: "0 12px 32px -10px rgba(29,63,108,0.28)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
