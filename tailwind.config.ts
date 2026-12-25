import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F4F3EE",
        ink: "#141618",
        muted: "#4B525E",
        line: "#D1CFC7",
        amber: "#D97706",
        safety: "#EAB308",
        blueprint: "#121518"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica Neue", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      boxShadow: { plate: "0 1px 2px rgba(20,22,24,.06)" }
    }
  },
  plugins: []
};
export default config;
