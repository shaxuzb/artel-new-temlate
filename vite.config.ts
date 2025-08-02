import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
// Node.js `path` modulini dinamik import qilish
import path from "node:path";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "touch-icon-192x192.png"],
      manifest: {
        name: "DILLER UZ",
        short_name: "DilleUz",
        description: "Mobile uchun zur",
        theme_color: "#422afb",
        background_color: "#422afb",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "touch-icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "touch-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
