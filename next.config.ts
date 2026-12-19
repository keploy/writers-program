import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH when the site is served from a sub-path
// (e.g. PR previews on GitHub Pages). Production stays at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
