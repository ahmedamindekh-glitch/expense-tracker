import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: "#f7f3ef",
          100: "#eee6de",
          200: "#dccbba",
          300: "#c8ae93",
          400: "#b38f6a",
          500: "#9a734f", // primary
          600: "#7b5b3e",
          700: "#5d442e",
          800: "#3f2e1f",
          900: "#22170f",
        },
        cream: "#fbf7f2",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgb(0 0 0 / 0.2)",
      },
    },
  },
  plugins: [forms],
} satisfies Config;
