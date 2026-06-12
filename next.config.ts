import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/about-paput",
        destination: "/about-cook",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
