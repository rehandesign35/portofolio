import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/portfolio.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
