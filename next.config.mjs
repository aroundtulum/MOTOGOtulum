/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/prueba', destination: '/prueba.html' },
    ];
  },
};

export default nextConfig;
