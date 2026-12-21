import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The existing `images/` folder is served as the public directory,
// so files stay exactly where they are.
export default defineConfig({
  plugins: [react()],
  publicDir: "images",
  base: "./",
  build: {
    chunkSizeWarningLimit: 1600,
  },
});
