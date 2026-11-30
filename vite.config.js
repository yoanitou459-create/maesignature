import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(projectRoot, "index.html"),
        about: resolve(projectRoot, "about.html"),
        blog: resolve(projectRoot, "blog.html"),
        contact: resolve(projectRoot, "contact.html"),
        gallery: resolve(projectRoot, "gallery.html"),
      },
    },
  },
});
