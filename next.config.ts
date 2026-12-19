import type { NextConfig } from 'next';
const nextConfig: NextConfig = { agentRules: false, allowedDevOrigins: ['*.e2b.app'], experimental: { agentUpgrade: false } };
export default nextConfig;
