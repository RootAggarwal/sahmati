import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sahmati: {
          50: "#f4f9f5",
          100: "#d9efdf",
          200: "#b7dfc1",
          300: "#84c890",
          400: "#59ab6b",
          500: "#3d8c50",
          600: "#2f6e41",
          700: "#285738",
          800: "#22462f",
          900: "#183323"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(4, 16, 8, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;

