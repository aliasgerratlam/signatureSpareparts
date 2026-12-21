import type { NextConfig } from "next";

// Static export: the taste-skill checks run on the built page in out/ (CLAUDE.md, stage 4).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
