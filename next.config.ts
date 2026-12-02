import type { NextConfig } from "next";

// Hosted on Vercel (needed for the AI chat and contact form API routes).
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
