import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages ? '/Hari-holiday-homes' : '';

const nextConfig: NextConfig = {
  transpilePackages: ['@hhh/shared', '@hhh/validators'],
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isGitHubPages
    ? {
        output: 'export',
        basePath,
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
      }
    : {
        images: {
          formats: ['image/avif', 'image/webp'],
          deviceSizes: [640, 750, 828, 1080, 1200, 1920],
          imageSizes: [160, 256, 384, 512, 640],
        },
      }),
};

export default nextConfig;
