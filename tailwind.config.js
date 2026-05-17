/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#059669",
          container: "#D1FAE5",
        },
        "on-primary": {
          DEFAULT: "#FFFFFF",
          container: "#064E3B",
        },
        secondary: {
          DEFAULT: "#0284C7",
          container: "#E0F2FE",
        },
        "on-secondary": {
          DEFAULT: "#FFFFFF",
          container: "#0C4A6E",
        },
        surface: {
          DEFAULT: "#F8FAFC",
          container: "#F1F5F9",
          "container-high": "#E2E8F0",
          variant: "#F8FAFC",
        },
        "on-surface": {
          DEFAULT: "#0F172A",
          variant: "#475569",
        },
        outline: {
          DEFAULT: "#94A3B8",
          variant: "#CBD5E1",
        },
        brand: {
          blue: "#3B82F6",
          sky: "#0EA5E9",
        },
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        full: "9999px",
      },
      fontFamily: {
        headline: ["Public Sans", "sans-serif"],
        display: ["Public Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Public Sans", "sans-serif"],
      },
      fontSize: {
        "label-lg": ["14px", "20px"],
        "body-medium": ["14px", "20px"],
        "label-sm": ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.05em" }],
        "body-sm": ["0.875rem", { lineHeight: "1.25rem" }],
        "body-base": ["1rem", { lineHeight: "1.5rem" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }],
        "title-md": ["1.25rem", { lineHeight: "1.75rem", fontWeight: "600" }],
        "title-lg": ["1.5rem", { lineHeight: "2rem", fontWeight: "600" }],
        "headline-sm": ["1.875rem", { lineHeight: "2.25rem", fontWeight: "700" }],
        "headline-md": ["2.25rem", { lineHeight: "2.5rem", fontWeight: "800" }],
        "headline-lg": ["3rem", { lineHeight: "1", fontWeight: "800" }],
        "display-sm": ["3.75rem", { lineHeight: "1", fontWeight: "900" }],
        "display-md": ["4.5rem", { lineHeight: "1", fontWeight: "900" }],
      },
    },
  },
  plugins: [],
};