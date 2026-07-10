import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    // This tells Next.js to completely ignore lint errors during the Vercel build
    ignoreDuringBuilds: true,
  },
  typescript: {
    // This tells Next.js to ignore TypeScript type-checking errors during the build
    ignoreBuildErrors: true,
  },
};

export default nextConfig;