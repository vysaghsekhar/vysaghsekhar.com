import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/works", destination: "/work", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/principles", destination: "/manual", permanent: true },
      { source: "/contact", destination: "/manual", permanent: true },
    ];
  },
};

export default nextConfig;
