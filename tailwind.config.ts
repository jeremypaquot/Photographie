import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)"], serif: ["var(--font-serif)"] },
      colors: { ink: "#11110f", paper: "#f8f7f3", mist: "#e8e6df" },
    },
  },
  plugins: [],
} satisfies Config;
