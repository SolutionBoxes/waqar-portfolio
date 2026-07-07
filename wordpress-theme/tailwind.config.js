/**
 * Tailwind build config for the WordPress theme. Mirrors the design tokens in
 * the root tailwind.config.ts. Rebuild the stylesheet after editing templates:
 *   npx tailwindcss -c wordpress-theme/tailwind.config.js \
 *     -i wordpress-theme/waqarfolio/assets/css/input.css \
 *     -o wordpress-theme/waqarfolio/assets/css/main.css --minify
 */
module.exports = {
  content: [
    "./wordpress-theme/waqarfolio/**/*.php",
    "./wordpress-theme/waqarfolio/assets/js/*.js",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          50: "#EEF1F7",
          100: "#D3DAE9",
          200: "#A7B5D3",
          300: "#7B90BD",
          400: "#4F6BA7",
          500: "#2E4A85",
          600: "#243B6B",
          700: "#1B2A4A",
          800: "#141F38",
          900: "#0D1526",
        },
        orange: {
          DEFAULT: "#F7941D",
          50: "#FEF3E4",
          100: "#FDE2C0",
          200: "#FBC981",
          300: "#F9AF51",
          400: "#F7941D",
          500: "#E07F0C",
          600: "#B9670A",
          700: "#8C4E08",
        },
        offwhite: "#F4F4F4",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      keyframes: {
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(0.9)", opacity: "0" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        orbit: "orbit 18s linear infinite",
        "orbit-reverse": "orbit 24s linear infinite reverse",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
      },
      boxShadow: {
        premium: "0 20px 45px -15px rgba(27, 42, 74, 0.25)",
        "premium-lg": "0 30px 60px -20px rgba(27, 42, 74, 0.35)",
      },
    },
  },
  plugins: [],
};
