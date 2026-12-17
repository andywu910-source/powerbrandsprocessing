import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves the exported `out/` directory. There is no Next server,
  // so Cache Components and the image optimizer stay off.
  // trailingSlash emits each route as `<route>/index.html`.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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
