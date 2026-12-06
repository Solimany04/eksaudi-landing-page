import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes plain HTML/CSS/JS to ./out,
 * which Cloudflare Pages serves for free (project "eksaudi").
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Types are checked by TypeScript 7 (tsgo) in `npm run typecheck`, which runs before every build.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
