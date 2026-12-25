import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@hhh/shared', '@hhh/validators'],
};

export default nextConfig;
