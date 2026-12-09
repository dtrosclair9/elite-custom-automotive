/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // 2026-12-08 restructure: custom wheels merged into Tires & Rims, engine and transmission split, and the
  // Houma/Thibodaux engine and wheel pages retired (Lockport-only services). If any of these routes comes
  // back, delete its redirect or it will silently intercept the new page.
  async redirects() {
    const to = (source, destination) => ({ source, destination, statusCode: 301 })
    return [
      to('/services/custom-wheels-tires-lockport-la', '/services/tires-rims-lockport-la'),
      to('/services/custom-wheels-tires-houma-la', '/services/tires-rims-lockport-la'),
      to('/services/custom-wheels-tires-thibodaux-la', '/services/tires-rims-lockport-la'),
      to('/services/engine-rebuild-transmission-service-lockport-la', '/services/engine-rebuild-lockport-la'),
      to('/services/engine-rebuild-transmission-service-houma-la', '/services/engine-rebuild-lockport-la'),
      to('/services/engine-rebuild-transmission-service-thibodaux-la', '/services/engine-rebuild-lockport-la'),
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
