import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#153D35",
          "primary-hover": "#0F2E28",
          secondary: "#A8C3B0",
          accent: "#DCEDE2",
          bg: "#F7F8F5",
          surface: "#FFFFFF",
          text: "#25332F",
          muted: "#5C6D67",
          border: "#E1E8E4",
          warning: "#D99B26",
          "warning-bg": "#FEF7E6",
          error: "#C24E4E",
          "error-bg": "#FDF0F0",
          success: "#1F6E58",
          "success-bg": "#E6F4EF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(21, 61, 53, 0.04), 0 4px 14px rgba(21, 61, 53, 0.03)",
        "card-hover": "0 4px 20px rgba(21, 61, 53, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
