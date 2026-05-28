/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Ye line Next.js ko HTML me convert karegi
  basePath: '/home', // Aapki repository ka naam
  images: {
    unoptimized: true, // GitHub Pages par images chalane ke liye zaroori hai
  },
};

module.exports = nextConfig;