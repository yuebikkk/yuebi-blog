const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

let hasSvgr = false;
try {
  require.resolve('@svgr/webpack');
  hasSvgr = true;
} catch {
  hasSvgr = false;
}

const isPagesExport = process.env.NEXT_BUILD_TARGET === 'pages';
const basePath = isPagesExport ? '/yuebi-blog' : '';
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (isPagesExport ? 'https://yuebikkk.github.io/yuebi-blog' : '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  output: isPagesExport ? 'export' : undefined,
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: isPagesExport,
  reactStrictMode: true,
  swcMinify: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_MODE: isPagesExport ? '1' : '',
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  images: {
    unoptimized: isPagesExport,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'source.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config) => {
    if (hasSvgr) {
      config.module.rules.push({
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        use: ['@svgr/webpack'],
      });
    }
    return config;
  },
};

module.exports = withBundleAnalyzer(nextConfig);
