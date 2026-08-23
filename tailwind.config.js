/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0D0F14",
          900: "#14171F",
          800: "#1D212C",
          700: "#2A2F3D",
          600: "#3E4457",
          400: "#8890A6",
          200: "#C7CBD9",
        },
        gold: {
          50: "#FFF9E6",
          100: "#FFF0BF",
          300: "#FFD84D",
          400: "#F9C623",
          500: "#F4B400",
          600: "#CC9500",
          700: "#9A7100",
        },
        cream: "#FAF8F3",
        mtn: "#FFCC00",
        telecel: "#E4032E",
        at: "#0B3FA6",
        mint: "#16A672",
      },
      fontWeight: {
        600: "600",
        700: "700",
        800: "800",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl: "14px",
        "2xl": "20px",
        "3xl": "28px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(13,15,20,0.06), 0 8px 24px -8px rgba(13,15,20,0.10)",
        lift: "0 2px 6px rgba(13,15,20,0.08), 0 16px 40px -12px rgba(13,15,20,0.18)",
        glow: "0 0 0 1px rgba(244,180,0,0.35), 0 8px 30px -6px rgba(244,180,0,0.35)",
      },
      keyframes: {
        pop: {
          "0%": { transform: "scale(0.96)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        pop: "pop 0.18s ease-out",
        slideUp: "slideUp 0.4s cubic-bezier(0.16,1,0.3,1)",
        pulseDot: "pulseDot 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
