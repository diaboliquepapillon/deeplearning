import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1120px"
      }
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"]
      },
      colors: {
        /* Warm canvas + ink (tinted neutrals — avoid pure gray/black) */
        background: "#f7f5f2",
        foreground: "#1c1917",
        card: "#fffcf9",
        border: "#e7e5e4",
        primary: "#134e4a",
        accent: {
          DEFAULT: "#0d9488",
          muted: "#ccfbf1"
        },
        muted: "#57534e"
      },
      boxShadow: {
        soft: "0 12px 40px -12px rgba(28, 25, 23, 0.08)",
        lift: "0 20px 50px -20px rgba(19, 78, 74, 0.12)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)"
      }
    }
  },
  plugins: []
};

export default config;
