import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: '/computer-vision-projects', destination: '/projects?area=vision', permanent: true },
      { source: '/llm-projects', destination: '/projects?area=llm', permanent: true },
    ];
  },
};

export default nextConfig;
