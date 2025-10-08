/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Configure static exports
  images: {
    unoptimized: true // Required for static export
  },

}

module.exports = nextConfig