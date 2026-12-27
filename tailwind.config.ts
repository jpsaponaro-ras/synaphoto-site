import type { Config } from "tailwindcss";

/**
 * Every colour maps to a CSS variable defined once in styles/tokens.css.
 * The hex values live there, not here.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "var(--ink-950)",
          900: "var(--ink-900)",
          800: "var(--ink-800)",
          700: "var(--ink-700)",
        },
        blue: { 700: "var(--blue-700)" },
        sky: { 300: "var(--sky-300)" },
        fg: {
          100: "var(--text-100)",
          200: "var(--text-200)",
          400: "var(--text-400)",
          500: "var(--text-500)",
        },
        ok: { 400: "var(--ok-400)" },
        warn: { 400: "var(--warn-400)" },
        bad: {
          400: "var(--bad-400)",
          300: "var(--bad-300)",
        },
        // Brand-mark palette — logo artwork and the header's paper chip only.
        brand: {
          paper: "var(--sp-paper)",
          ink: "var(--sp-ink)",
          clay: "var(--sp-clay)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      borderRadius: {
        card: "12px",
        button: "10px",
        thumb: "8px",
      },
      maxWidth: {
        prose: "68ch",
      },
      transitionDuration: {
        "180": "180ms",
      },
    },
  },
  plugins: [],
};

export default config;
