import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/semantic-toolkit-prototype',
  assetPrefix: '/semantic-toolkit-prototype',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
