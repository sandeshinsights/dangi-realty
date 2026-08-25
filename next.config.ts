import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Only the home-page hero background still comes from Unsplash; listing
    // photos no longer do. Drop this once that hero image moves to /public.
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
