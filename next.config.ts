import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder listing photos are hot-linked from Unsplash for v1.
    // When real listing photos arrive, move them to /public and drop this.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // The site moved from an agency structure to a personal-brand structure.
      { source: "/agents", destination: "/about", permanent: true },
      { source: "/agents/:path*", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
