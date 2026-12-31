import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Fotka jde do Medevio přes server (limit Medevio je 5 MB, výchozí limit Next.js 1 MB).
      bodySizeLimit: "6mb",
    },
  },
  // Při `next dev` vypíše do terminálu každé volání Medevio API (na produkci nic).
  logging: {
    fetches: { fullUrl: true },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // Kořen projektu. Bez toho Next.js zkoumá i package-lock.json v domovské složce.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
