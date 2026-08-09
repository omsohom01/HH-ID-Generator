import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070806",
        acid: "#c7ff2f",
        blaze: "#ff5a1f",
      },
      fontFamily: {
        sans: ["var(--font-space)", "sans-serif"],
        display: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        acid: "0 0 40px rgba(199,255,47,.16)",
      },
      animation: {
        scan: "scan 4s linear infinite",
        float: "float 7s ease-in-out infinite",
        pop: "pop .35s cubic-bezier(.2,.8,.2,1)",
      },
      keyframes: {
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(900%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        pop: { "0%": { transform: "scale(.96)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
      },
    },
  },
  plugins: [],
} satisfies Config;
