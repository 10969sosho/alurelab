import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        violet: "#6C63FF",
        cyan: "#00D2FF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-jakarta)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 70px rgba(74, 58, 160, .10)",
        glow: "0 20px 80px rgba(108, 99, 255, .22)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        pulseSoft: "pulseSoft 4s ease-in-out infinite",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-16px)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        pulseSoft: { "0%,100%": { opacity: ".55", transform: "scale(1)" }, "50%": { opacity: ".9", transform: "scale(1.08)" } },
      },
    },
  },
  plugins: [],
};

export default config;
