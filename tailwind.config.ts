import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Serious, respectful, non-sensational palette
        navy: {
          DEFAULT: "#0f1f3d",
          50: "#eef1f7",
          100: "#d4dbea",
          700: "#16294d",
          800: "#0f1f3d",
          900: "#0a1730",
        },
        muted: {
          red: "#9b2c2c",
          redSoft: "#c05050",
        },
        ink: "#1f2733",
        soft: {
          gray: "#e9ecf1",
          grayDark: "#5b6472",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
