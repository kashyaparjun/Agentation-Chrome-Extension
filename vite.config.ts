import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { crx } from "@crxjs/vite-plugin";
import manifest from "./manifest.json";

export default defineConfig({
  plugins: [
    react(),
    crx({ manifest }),
  ],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
  define: {
    __VERSION__: JSON.stringify("1.0.0"),
  },
  build: {
    outDir: "dist",
    sourcemap: true,
    minify: false,
  },
});
