import type { NextConfig } from "next";

const basePath = "/mun_4.0";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: process.env.NODE_ENV === "production",

  // Expose basePath to the app: Next.js does not prepend it to plain CSS
  // url() or <img> paths pointing at files in /public.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  images: {
    unoptimized: true,
  },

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
