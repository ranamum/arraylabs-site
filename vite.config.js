import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about/index.html"),
        diagnostic: resolve(__dirname, "diagnostic/index.html"),
        calendarSync: resolve(__dirname, "calendar-sync/index.html"),
        book: resolve(__dirname, "book/index.html"),
      },
    },
  },
});
