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
        ethiopia: {
          green: "#009A44",
          yellow: "#FCDD09",
          red: "#EF3340",
          blue: "#0F47AF",
        },
        brand: {
          primary: "#0F47AF",
          secondary: "#009A44",
          accent: "#FCDD09",
          danger: "#EF3340",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0F47AF 0%, #1a5cc8 50%, #009A44 100%)",
      },
      padding: {
        safe: "env(safe-area-inset-bottom, 0px)",
      },
    },
  },
  plugins: [],
};

export default config;
