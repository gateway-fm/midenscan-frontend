const nextConfig = {
  // https://github.com/vercel/next.js/discussions/32920
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  output: "standalone",
  compiler: {
    relay: {
      src: "./",
      artifactDirectory: "./libs/types/__generated__",
      language: "typescript",
    },
  },
};

module.exports = nextConfig;
