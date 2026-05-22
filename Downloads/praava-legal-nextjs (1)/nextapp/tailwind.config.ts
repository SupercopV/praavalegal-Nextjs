import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2d2a5e",
        muted: "#6b6ea8",
        bg: "#f4f6fb",
        brandBlue: "#2a3cff",
        brandOrange: "#f08a3e",
        brandDark: "#1e1b3a",
        brandLilac: "#b9b8e8",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Helvetica", "Arial"],
      },
    },
  },
  plugins: [],
};
export default config;
