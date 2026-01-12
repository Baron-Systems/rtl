/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable static export for Cloudflare Pages
  // Set NEXT_EXPORT=true or use build:static script
  output: process.env.NEXT_EXPORT === 'true' ? 'export' : undefined,
  images: {
    domains: ['localhost'],
    // Required for static export
    unoptimized: process.env.NEXT_EXPORT === 'true',
  },
  // Help with routing on static hosting
  trailingSlash: true,
}

module.exports = nextConfig

