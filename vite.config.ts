// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Static build for GitHub Pages. BASE_PATH is "/" locally and in CI (the site is served from the user site root).
const basePath = process.env["BASE_PATH"] ?? "/";

export default defineConfig({
  // Skip the Nitro/Cloudflare server build: the site is deployed as static files only.
  nitro: false,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    // Prerender every route to static HTML, discovering routes through internal links.
    prerender: { enabled: true, crawlLinks: true },
    // Renders the app's "Page not found" route, copied to 404.html after the build.
    pages: [{ path: "/404" }],
  },
  vite: {
    base: basePath,
  },
});
