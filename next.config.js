const path = require('path');

const isVercel = !!process.env.VERCEL;

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isVercel ? {} : {
    distDir: process.env.NEXT_DIST_DIR || '.next',
    output: process.env.NEXT_OUTPUT_MODE,
    experimental: {
      outputFileTracingRoot: path.join(__dirname, '../'),
    },
    webpack: (config, { isServer }) => {
      if (!isServer) {
        config.output.filename = 'static/chunks/[name]-[contenthash:8].js';
        config.output.chunkFilename = 'static/chunks/[contenthash:16].js';
      }
      return config;
    },
  }),
  productionBrowserSourceMaps: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: { unoptimized: true },
};

module.exports = nextConfig;