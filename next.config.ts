import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Needed because the site has two root layouts (English and Albanian).
    globalNotFound: true,
  },
  // Albanian Marketing and Content pages moved to their own Albanian addresses.
  async redirects() {
    return [
      { source: "/sq/work/marketing", destination: "/sq/agjenci-marketingu", permanent: true },
      { source: "/sq/work/content-creation", destination: "/sq/influencer-marketing", permanent: true },
    ];
  },
};

export default nextConfig;
