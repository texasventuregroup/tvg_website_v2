import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // PostHog reverse proxy so analytics are not blocked by ad blockers
  async rewrites() {
    return [
      // NYC winter trip app: a self-contained, password-protected page in public/nyc
      { source: '/nyc', destination: '/nyc/index.html' },
      { source: '/nyc/', destination: '/nyc/index.html' },
      {
        source: '/ingest/static/:path*',
        destination: 'https://us-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/array/:path*',
        destination: 'https://us-assets.i.posthog.com/array/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://us.i.posthog.com/:path*',
      },
    ];
  },
  // Required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
  // Image optimization settings - Vercel optimizes automatically
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.logo.dev',
      },
    ],
  },
};

export default nextConfig;
