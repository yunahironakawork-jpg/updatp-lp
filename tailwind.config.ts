import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1F3A5F",
          50: "#F0F4F9",
          100: "#D6E0EC",
          900: "#1F3A5F",
        },
        brand: {
          blue: "#2563EB",
          cyan: "#06B6D4",
          orange: "#FB923C",
          orangeDark: "#F97316",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-noto)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Hiragino Sans",
          "Hiragino Kaku Gothic ProN",
          "Meiryo",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(31, 58, 95, 0.08)",
        "soft-lg": "0 10px 40px rgba(31, 58, 95, 0.12)",
        "soft-xl": "0 20px 50px rgba(31, 58, 95, 0.15)",
        "card": "0 2px 4px rgba(31, 58, 95, 0.04), 0 10px 30px rgba(31, 58, 95, 0.08)",
        "orange-glow": "0 8px 28px rgba(251, 146, 60, 0.45), 0 4px 12px rgba(249, 115, 22, 0.25)",
        "blue-glow": "0 8px 28px rgba(37, 99, 235, 0.35), 0 4px 12px rgba(31, 58, 95, 0.2)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #1F3A5F 0%, #2563EB 50%, #06B6D4 100%)",
        "soft-gradient":
          "linear-gradient(180deg, #F0F7FF 0%, #FFFFFF 100%)",
        "cyan-gradient":
          "linear-gradient(135deg, #06B6D4 0%, #2563EB 100%)",
        "orange-gradient":
          "linear-gradient(135deg, #FB923C 0%, #F97316 100%)",
        "soft-gradient-strong":
          "linear-gradient(180deg, #E0EDFB 0%, #F5FAFF 50%, #FFFFFF 100%)",
        "dot-pattern":
          "radial-gradient(circle, rgba(37,99,235,0.12) 1px, transparent 1px)",
        "grid-pattern":
          "linear-gradient(rgba(37,99,235,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.05) 1px, transparent 1px)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "pulse-glow": "pulseGlow 2.5s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": {
            boxShadow:
              "0 8px 28px rgba(251, 146, 60, 0.45), 0 4px 12px rgba(249, 115, 22, 0.25)",
          },
          "50%": {
            boxShadow:
              "0 12px 36px rgba(251, 146, 60, 0.6), 0 6px 18px rgba(249, 115, 22, 0.35)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
