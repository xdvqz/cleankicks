import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },
      colors: {
        brand: {
          orange: "#FF4500",
          yellow: "#FFE135",
          pink: "#FF69B4",
          cyan: "#00CFFF",
          green: "#98FF98",
          cream: "#FFFBEF",
          dark: "#0f0f0f",
        },
      },
    },
  },
  plugins: [],
};

export default config;