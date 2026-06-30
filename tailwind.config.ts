import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        aviation: {
          night: "#07111f",
          navy: "#0b2341",
          blue: "#1466b8",
          sky: "#e7f3ff",
          amber: "#f5b841",
          lime: "#49b46d",
          slate: "#283343"
        }
      },
      boxShadow: {
        premium: "0 24px 70px rgba(7, 17, 31, 0.18)",
        soft: "0 16px 42px rgba(7, 17, 31, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
