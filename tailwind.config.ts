import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "hh-green": "#064828",       // Bright saturated HH green
        "hh-green-dark": "#02160b",  // Very dark green for contrast
        "hh-dark": "#02160b",        // Alias for dark background/borders
        "hh-green-mid": "#0a5d35",   // Medium saturated green
        "hh-yellow": "#ffe600",      // Strong warm yellow
        "hh-pink": "#ff2a85",        // Vivid pink accent
        "hh-cream": "#f6f3e7",       // Warm off-white
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        display: ["var(--font-heading)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-mono)", "sans-serif"],
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        pop: "pop .25s cubic-bezier(.2,.8,.2,1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pop: {
          "0%": { transform: "scale(.98)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;


