import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: "#1B4332",
          dark: "#0D2818",
          light: "#2D6A4F",
        },
        red: {
          DEFAULT: "#C0392B",
          light: "#E74C3C",
        },
        cream: {
          DEFAULT: "#FAF7F2",
          dark: "#F0EBE3",
        },
        gold: {
          DEFAULT: "#F0A500",
        },
        dark: "#1A1A1A",
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', "sans-serif"],
        display: ['"Plus Jakarta Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
