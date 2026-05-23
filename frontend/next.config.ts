import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['localhost', 'trycloudflare.com', '*.trycloudflare.com'],
};

export default nextConfig;
