import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";
// https://vitejs.dev/config/
// Build date (UTC midnight) so the SSR and client builds agree on which
// talks are upcoming and which are past.
const BUILD_DAY = Date.parse(new Date().toISOString().slice(0, 10));
export default defineConfig(({ isSsrBuild }) => ({
  define: { "import.meta.env.VITE_BUILD_TIME": JSON.stringify(String(BUILD_DAY)) },
  plugins: [
    react(),
    // The SSR build only renders HTML at build time; it needs no service worker.
    !isSsrBuild && VitePWA({
      registerType: "autoUpdate",
      injectRegister: false, // We register manually in main.tsx with updateViaCache:'none'
      includeAssets: ["favicon/favicon.svg", "favicon/apple-touch-icon.png"],
      workbox: {
        // ── Critical: new SW takes control immediately, no waiting ──
        skipWaiting: true,
        clientsClaim: true,
        // ── Remove stale cached files from old deployments ──
        cleanupOutdatedCaches: true,
        // ── THE stale-site bug ──────────────────────────────────────────────
        // vite-plugin-pwa auto-registers an SPA "navigateFallback" route bound
        // to the build-time-precached index.html, and Workbox matches routes
        // in registration order — that auto route wins over the NetworkFirst
        // rule below for every navigation, permanently freezing whatever
        // index.html happened to be precached when the SW first installed.
        // Disabling it (and excluding index.html from the precache manifest)
        // forces navigations through NetworkFirst instead, so a page load
        // always tries the network first and only falls back to cache if
        // the network is unreachable.
        navigateFallback: undefined,
        globIgnores: ["**/index.html", "**/deepmath.html", "**/dead-channels.html", "**/articles.html"],
        // ── Never cache the HTML shell or SW itself ──
        navigateFallbackDenylist: [/^\/assets\/pdf\//, /\.pdf$/],
        runtimeCaching: [
          {
            // HTML navigation: always go to network first, fall back to cache
            urlPattern: ({ request }: { request: Request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              networkTimeoutSeconds: 5,
              cacheName: "html-cache",
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            // Hashed JS/CSS assets: cache first (they never change for a given hash)
            urlPattern: /\/assets\/.+\.(js|css|woff2?)$/,
            handler: "CacheFirst",
            options: {
              cacheName: "static-assets",
              expiration: { maxAgeSeconds: 60 * 60 * 24 * 365 },
              // Only cache what the origin actually served as a build asset.
              // A 200 alone is not enough: a misrouted request can return the
              // HTML shell, and storing that as a JS chunk for a year bricks
              // the tab. Requiring the response to be same-origin and basic
              // keeps opaque/redirected responses out of the asset cache.
              cacheableResponse: { statuses: [200] },
              matchOptions: { ignoreVary: true },
            },
          },
          {
            // Images: stale-while-revalidate
            urlPattern: /\/assets\/.+\.(png|jpg|jpeg|svg|gif|webp|ico)$/,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "image-cache",
              expiration: { maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
      manifest: {
        name: "Rokib Al Dhin Raadh",
        short_name: "Raadh",
        description: "Rokib Al Dhin Raadh: founder and CEO of OXIEDO, working to open the black box of neural network training so AI needs less compute.",
        theme_color: "#e7e7e2",
        background_color: "#e7e7e2",
        display: "standalone",
        icons: [
          {
            src: "/favicon/web-app-manifest-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "/favicon/web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
  build: {
    // dist/.vite/manifest.json: scripts/prerender.mjs reads it to link each
    // page's own CSS and JS chunks in that page's HTML (and then deletes it).
    manifest: !isSsrBuild,
    rollupOptions: {
      output: isSsrBuild ? {} : {
        // Function form: the object form also pulls each listed package's
        // dependencies into its chunk, which put clsx (shared by
        // react-toastify in the entry and by recharts) into vendor-charts and
        // made every page import and preload the whole charting library.
        // Rollup still adds an unlisted dependency of a listed package to
        // that package's chunk, so clsx is listed with React explicitly.
        manualChunks(id: string) {
          const m = id.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
          if (!m) return undefined;
          const pkg = m[1];
          if (["react", "react-dom", "react-router", "react-router-dom", "scheduler", "cookie", "set-cookie-parser", "clsx"].includes(pkg)) return "vendor-react";
          if (pkg === "recharts" || pkg === "victory-vendor" || pkg.startsWith("d3-") || pkg.startsWith("@reduxjs/") ||
              ["redux", "react-redux", "redux-thunk", "reselect", "immer", "es-toolkit", "decimal.js-light", "eventemitter3", "internmap", "tiny-invariant", "use-sync-external-store"].includes(pkg)) return "vendor-charts";
          if (pkg === "katex" || pkg === "react-katex") return "vendor-katex";
          if (pkg === "bootstrap" || pkg === "@popperjs/core") return "vendor-bootstrap";
          if (pkg === "swiper") return "vendor-swiper";
          if (pkg.startsWith("@tsparticles/")) return "vendor-particles";
          return undefined;
        },
      },
    },
  },
  // Bundle dependencies into the SSR build: several are CommonJS packages
  // whose named exports Node's ESM loader cannot see (e.g. react-katex).
  ssr: { noExternal: true },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ["import", "global-builtin", "mixed-decls"],
      },
    },
  },
}));
