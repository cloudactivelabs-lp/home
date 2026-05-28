/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/home',
  assetPrefix: '/home',
  images: {
    unoptimized: true, 
  },
};

export default nextConfig;