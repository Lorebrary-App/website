import type { NextConfig } from "next";

// cacheComponents and partialPrefetching (create-next-app defaults) are not supported with output: 'export'.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true }, // we ship pre-sized art
  reactStrictMode: true,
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
