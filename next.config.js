/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["res.cloudinary.com", "images.unsplash.com"],
    formats: ["image/avif", "image/webp"]
  },
  experimental: {
    appDir: true
  }
};

module.exports = nextConfig;
