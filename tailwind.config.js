/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f6f4ef",
        foreground: "#151515",
        "muted-foreground": "#5f5d58",
        border: "#dedad1",
        card: "#fbfaf7",
        accent: "#ece7dc",
        primary: "#c8501e",
        "primary-foreground": "#ffffff",
        ink: "#151515",
        "ink-foreground": "#f6f4ef",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
