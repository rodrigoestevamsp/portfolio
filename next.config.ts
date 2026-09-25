import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 810, 1200, 1660, 2560, 3200],
    qualities: [75, 95],
  },
}

export default nextConfig
