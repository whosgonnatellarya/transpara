import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          400: "#22d3ee",
          500: "#06b6d4",
          700: "#0e7490"
        }
      }
    },
  },
  plugins: [],
} satisfies Config;
