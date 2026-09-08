import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    allowedDevOrigins: ["0.0.0.0", "localhost"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Fix: tell Next.js the correct root to avoid lockfile conflict with /home/cwd/package-lock.json
  outputFileTracingRoot: path.join(__dirname),
  eslint: {
    // Ignore ESLint errors during build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
