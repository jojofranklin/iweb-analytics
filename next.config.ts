import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/iweb-analytics",
  assetPrefix: "/iweb-analytics",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
