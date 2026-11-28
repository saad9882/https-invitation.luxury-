/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*local*",
      },
    ],
  },
  optimizeFonts: false,
  experimental: {
    outputFileTracingIncludes: {
      '/invite/**': ['./src/templates-source/**/*', './public/demos/**/*'],
    },
  },
};

module.exports = nextConfig;
