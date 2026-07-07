import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ethiopian flag colors as brand palette
        ethiopia: {
          green: "#009A44",
          yellow: "#FCDD09",
          red: "#EF3340",
          blue: "#0F47AF",
        },
        brand: {
          primary: "#0F47AF",   // deep blue – trust / education
          secondary: "#009A44", // green  – growth
          accent: "#FCDD09",    // yellow – energy
          danger: "#EF3340",    // red
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0F47AF 0%, #1a5cc8 50%, #009A44 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
