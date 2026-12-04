import type { NextConfig } from "next";

// `next build` (GitHub Pages) sets NODE_ENV=production automatically and
// `next dev` sets it to "development", so no .env file is needed.
// Production is served from /mun_4.0; local dev is served from /.
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/mun_4.0" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: isProd,

  // Expose basePath to the app: Next.js does not prepend it to plain CSS
  // url() or <img> paths pointing at files in /public.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  images: {
    unoptimized: true,
  },

  // Allow opening the dev server via 127.0.0.1 as well as localhost.
  allowedDevOrigins: ["127.0.0.1"],

  reactCompiler: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
