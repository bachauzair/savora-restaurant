import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primaryDark: "#171717",
        secondaryDark: "#262626",
        warmCream: "#FAF6EF",
        terracotta: "#C76B45",
        softBeige: "#EDE3D5",
        mutedText: "#77716B",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
