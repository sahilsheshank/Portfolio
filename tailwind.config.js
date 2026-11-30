/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Only apply hover styles on devices that can actually hover (no sticky hover on touch)
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'Geist Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      // Every neutral is a theme variable ("r g b"), so light mode flips the whole site
      // by swapping values in index.css instead of duplicating classes.
      colors: {
        white: "rgb(var(--c-white) / <alpha-value>)",
        black: "rgb(var(--c-black) / <alpha-value>)",
        neutral: {
          50: "rgb(var(--n-50) / <alpha-value>)",
          100: "rgb(var(--n-100) / <alpha-value>)",
          200: "rgb(var(--n-200) / <alpha-value>)",
          300: "rgb(var(--n-300) / <alpha-value>)",
          400: "rgb(var(--n-400) / <alpha-value>)",
          500: "rgb(var(--n-500) / <alpha-value>)",
          600: "rgb(var(--n-600) / <alpha-value>)",
          700: "rgb(var(--n-700) / <alpha-value>)",
          800: "rgb(var(--n-800) / <alpha-value>)",
          900: "rgb(var(--n-900) / <alpha-value>)",
          950: "rgb(var(--n-950) / <alpha-value>)",
        },
        // Surfaces from the design system
        ink: {
          base: "rgb(var(--ink-base) / <alpha-value>)",
          900: "rgb(var(--ink-900) / <alpha-value>)",
          800: "rgb(var(--ink-800) / <alpha-value>)",
          700: "rgb(var(--ink-700) / <alpha-value>)",
          600: "rgb(var(--ink-600) / <alpha-value>)",
          500: "rgb(var(--ink-500) / <alpha-value>)",
        },
      },
      transitionTimingFunction: {
        // Strong custom curves: entering/exiting, on-screen movement, drawers, colour changes
        DEFAULT: "cubic-bezier(0.23, 1, 0.32, 1)",
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
        standard: "ease",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" },
        },
        "aurora-a": {
          "0%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "100%": { transform: "translate3d(12%, 8%, 0) scale(1.2)" },
        },
        "aurora-b": {
          "0%": { transform: "translate3d(0, 0, 0) scale(1.1)" },
          "100%": { transform: "translate3d(-14%, 10%, 0) scale(0.9)" },
        },
        "aurora-c": {
          "0%": { transform: "translate3d(0, 0, 0) scale(0.9)" },
          "100%": { transform: "translate3d(10%, -12%, 0) scale(1.15)" },
        },
      },
      animation: {
        marquee: "marquee 50s linear infinite",
        "marquee-reverse": "marquee 50s linear infinite reverse",
        "aurora-a": "aurora-a 18s ease-in-out infinite alternate",
        "aurora-b": "aurora-b 24s ease-in-out infinite alternate",
        "aurora-c": "aurora-c 21s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
}
