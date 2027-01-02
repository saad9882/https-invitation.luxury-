/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*local*",
      },
    ],
  },
  optimizeFonts: true,
  experimental: {
    outputFileTracingIncludes: {
      '/invite/**': ['./src/templates-source/**/*', './public/demos/**/*'],
    },
  },
};

module.exports = nextConfig;
