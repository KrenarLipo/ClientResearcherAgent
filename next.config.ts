import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Needed because the site has two root layouts (English and Albanian).
    globalNotFound: true,
  },
};

export default nextConfig;
