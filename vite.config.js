import { defineConfig } from "vite";

export default defineConfig({
  base: "/Rizon-Team/",

  server: {
    port: 3000,
    open: true,
  },

  build: {
    outDir: "dist",
    minify: "terser",
    emptyOutDir: true,
  },
});
