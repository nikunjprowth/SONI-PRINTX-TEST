/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.31.144"],
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
