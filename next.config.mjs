/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'websitemain-tau.vercel.app' },
      { protocol: 'https', hostname: 'prajwalportfolio.pythonanywhere.com' },
    ],
  },
  async headers() {
    return [
      {
        // Long-cache the static, fingerprint-free assets that never change.
        source: '/:all*(svg|png|ico|webmanifest)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
