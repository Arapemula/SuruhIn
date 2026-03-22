import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Allow mobile testing via LAN IP
  allowedDevOrigins: ['192.168.180.162', 'localhost'], // @ts-ignore
};

export default nextConfig;
