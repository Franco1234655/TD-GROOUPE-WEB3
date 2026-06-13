import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Autorise tout le réseau local (toutes IPs 192.168.x.x, 10.x.x.x, etc.)
  allowedDevOrigins: ['*'],
};

export default nextConfig;
