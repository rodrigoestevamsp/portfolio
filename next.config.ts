import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 810, 1200, 1660, 2560, 3200],
    qualities: [75, 95],
  },
  // Splash: hide the unfinished portfolio. Temporary (307) so browsers don't cache it.
  async redirects() {
    return ['/work', '/work/:path*', '/about', '/contact'].map((source) => ({
      source,
      destination: '/',
      permanent: false,
    }))
  },
  // Static HTML pages in public/<name>/index.html, served at /<name>
  async rewrites() {
    return [{ source: '/enter', destination: '/enter/index.html' }]
  },
}

export default nextConfig
