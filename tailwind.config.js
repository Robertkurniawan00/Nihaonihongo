/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans JP",
          "Noto Sans SC",
          "Yu Gothic UI",
          "Microsoft YaHei",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "Noto Serif JP",
          "Noto Serif SC",
          "Yu Mincho",
          "SimSun",
          "Georgia",
          "serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scalePop: {
          "0%": { transform: "scale(0.88)", opacity: "0.4" },
          "60%": { transform: "scale(1.06)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-6px)" },
          "40%": { transform: "translateX(6px)" },
          "60%": { transform: "translateX(-4px)" },
          "80%": { transform: "translateX(4px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-5px)" },
        },
        bounceJoy: {
          "0%, 100%": { transform: "translateY(0) scale(1, 1)" },
          "25%": { transform: "translateY(-10px) scale(0.95, 1.07)" },
          "50%": { transform: "translateY(0) scale(1.06, 0.94)" },
          "75%": { transform: "translateY(-5px) scale(0.98, 1.03)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-6deg)" },
          "75%": { transform: "rotate(6deg)" },
        },
        confettiFloat: {
          "0%": { opacity: "0", transform: "translateY(10px) scale(0.5) rotate(0deg)" },
          "25%": { opacity: "1", transform: "translateY(-8px) scale(1.1) rotate(12deg)" },
          "100%": { opacity: "0", transform: "translateY(-44px) scale(0.75) rotate(-15deg)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.25s ease-out forwards",
        slideUp: "slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        scalePop: "scalePop 0.3s ease-out forwards",
        shake: "shake 0.35s ease-in-out",
        floatSlow: "floatSlow 2.8s ease-in-out infinite",
        bounceJoy: "bounceJoy 0.65s ease-in-out",
        wiggle: "wiggle 0.45s ease-in-out infinite",
        confettiFloat: "confettiFloat 1.1s ease-out forwards",
      },
    },
  },
  plugins: [],
};
