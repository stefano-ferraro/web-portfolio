import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // niente sourcemap in produzione: non serve pubblicare i sorgenti
    sourcemap: false,
    assetsInlineLimit: 0, // niente data: URI per font e immagini, tutto da 'self'
  },
  ssr: {
    noExternal: ["@fontsource-variable/space-grotesk", "@fontsource-variable/inter", "@fontsource/jetbrains-mono"],
  },
});
