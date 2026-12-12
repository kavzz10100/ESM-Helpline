import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EEF2EA",
          100: "#E5E9E1",
          200: "#CFD8C9",
          300: "#B3C2AB",
          600: "#4A6655",
          700: "#294B38",
          800: "#183D2B",
          900: "#10291D",
          950: "#0B1E15",
        },
        brass: {
          50: "#FAF6EB",
          100: "#F2E9CF",
          200: "#E7D5A4",
          300: "#DFC888",
          400: "#D5B66A",
          500: "#C7A34F",
          600: "#A88332",
          700: "#7A5D1E",
          800: "#5C4514",
        },
        alert: {
          50: "#FDF3F1",
          700: "#BA2D2D",
        },
        paper: "#F7F8F2",
        ink: "#202A24",
        muted: "#4B574E",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "var(--font-sans)", "Arial", "sans-serif"],
        serif: ["var(--font-heading)", "var(--font-sans)", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
      borderRadius: {
        "2xl": "var(--radius-card)",
        "3xl": "var(--radius-panel)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        lift: "var(--shadow-lift)",
      },
    },
  },
  plugins: [],
};

export default config;
