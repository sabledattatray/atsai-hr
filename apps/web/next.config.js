/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Use standalone mode in Docker/Linux CI environments (avoids Windows symlink EPERM restrictions locally)
  output: process.env.STANDALONE === 'true' ? 'standalone' : undefined,
  transpilePackages: ['@atsai/config', '@nexora/types', '@nexora/validation'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.API_URL || 'http://localhost:4000'}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
