/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/stitch-landing.html' },
      ],
    }
  },
}

export default nextConfig
