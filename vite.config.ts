import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig(async () => {
  const plugins: Parameters<typeof defineConfig>[0] extends infer T
    ? T extends { plugins?: infer P }
      ? P
      : never
    : never = [react(), cloudflare()];

  // Bundle visualizer is opt-in via `ANALYZE=1 npm run build`.
  if (process.env.ANALYZE) {
    const { visualizer } = await import("rollup-plugin-visualizer");
    plugins.push(
      visualizer({
        filename: "dist/stats.html",
        gzipSize: true,
        brotliSize: true,
        open: false,
      }),
    );
  }

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: { overlay: false },
    },
    plugins,
    resolve: {
      alias: { "@": path.resolve(__dirname, "./src") },
    },
    build: {
      target: "es2022",
      sourcemap: true,
      rollupOptions: {
        output: {
          // Rolldown (Vite 8) requires `manualChunks` to be a function.
          manualChunks(id: string) {
            if (id.includes("/AntConstellation")) {
              return "hero-fx";
            }
            if (
              id.includes("/landing/Hero.tsx") ||
              id.includes("/landing/ThemeToggle") ||
              id.includes("/landing/ScrollIndicator")
            ) {
              return "hero";
            }
            if (!id.includes("node_modules")) return undefined;
            if (
              id.includes("/react-router") ||
              id.includes("/react-dom/") ||
              id.includes("/react/")
            ) {
              return "react-vendor";
            }
            if (
              id.includes("/react-hook-form") ||
              id.includes("/@hookform/") ||
              id.includes("/zod/")
            ) {
              return "form-vendor";
            }
            return undefined;
          },
        },
      },
    },
  };
});