import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12203A",
          50: "#EEF1F6",
          100: "#D6DCE8",
          200: "#AEB9D0",
          300: "#8696B8",
          400: "#5E739F",
          500: "#3C5081",
          600: "#243863",
          700: "#182A4C",
          800: "#12203A",
          900: "#0B1526",
          950: "#070D18",
        },
        sand: {
          DEFAULT: "#B08A3E",
          50: "#FAF5EA",
          100: "#F1E4C6",
          200: "#E4CC96",
          300: "#D6B368",
          400: "#C49E4C",
          500: "#B08A3E",
          600: "#8E6E30",
          700: "#6C5325",
          800: "#4A3919",
          900: "#2A200E",
        },
        paper: {
          DEFAULT: "#F7F3EA",
          light: "#FCFAF4",
          dark: "#EFE8D8",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "76rem",
      },
      letterSpacing: {
        widest2: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
