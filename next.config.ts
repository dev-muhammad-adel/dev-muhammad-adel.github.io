import type { NextConfig } from "next";

// Static export for GitHub Pages. If the site is served from a sub-path
// (https://<user>.github.io/<repo>/), set NEXT_PUBLIC_BASE_PATH="/<repo>" at build time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;
