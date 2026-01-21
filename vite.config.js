import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,      // fixed frontend port
    strictPort: true // do not auto-switch to another port
  }
});
