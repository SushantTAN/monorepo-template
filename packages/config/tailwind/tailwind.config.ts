import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // every app and package using Tailwind will extend this
    "../../apps/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0070f3",
          dark: "#0366d6",
        },
      },
    },
  },
  plugins: [],
};

export default config;