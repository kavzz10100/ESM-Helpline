import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#EBF0E6", 100: "#E2E6DC", 200: "#CBD3C4", 600: "#596350", 700: "#46513E", 800: "#2B3A1C", 900: "#1C2216" },
        brass: { 50: "#F9F4E8", 100: "#EFE1B8", 300: "#E5C77A", 500: "#C28E26", 600: "#A87618", 700: "#755613" },
        alert: { 50: "#FDF3F1", 700: "#BA2D2D" },
        paper: "#F8F8F4",
        ink: "#1C2216",
        muted: "#596350",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        serif: ["var(--font-heading)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Noto Sans", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,34,22,.06), 0 6px 20px -6px rgba(28,34,22,.10)",
        lift: "0 2px 4px rgba(28,34,22,.06), 0 16px 32px -12px rgba(28,34,22,.22)",
      },
    },
  },
  plugins: [],
};
export default config;
