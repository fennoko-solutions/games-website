import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files, so there is no server to optimise images.
  output: "export",
  images: { unoptimized: true },
  // Store listings link to /junkaboo/privacy/ and /junkaboo/support/.
  trailingSlash: true,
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
