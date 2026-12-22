import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The existing `images/` folder is served as the public directory,
// so files stay exactly where they are.
export default defineConfig({
  plugins: [react()],
  publicDir: "images",
  base: "./",
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three")) return "vendor-three";
          if (
            id.includes("node_modules/gsap") ||
            id.includes("node_modules/@gsap") ||
            id.includes("node_modules/framer-motion") ||
            id.includes("node_modules/lenis")
          ) {
            return "vendor-motion";
          }
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) {
            return "vendor-react";
          }
        },
      },
    },
  },
});
