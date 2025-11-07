/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/careerapi/:path*',
        destination: 'http://localhost:8000/careerapi/:path*',
      },
    ]
  },
}

export default nextConfig