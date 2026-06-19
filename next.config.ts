import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // High-res source photos; allow modern formats and generous sizes.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
