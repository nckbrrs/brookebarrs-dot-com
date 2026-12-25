import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are served as static files; functions don't need copies. Without this, the build-time read in
  // src/lib/blur-placeholder.ts makes Next pack all of /public into five functions (400+ MB each).
  outputFileTracingExcludes: { "/*": ["./public/**/*"] },
  // Photos are resized during the build, not by Vercel: its free plan allows 5,000 resizes a month, and
  // with 500+ photos at up to 15 widths each this site used them all, after which photos stopped loading.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1920],
    imageSizes: [],
  },
  turbopack: {
    rules: {
      "*.{jpg,jpeg,png}": { condition: { path: /^public\/images\// }, loaders: ["./scripts/photo-import.mjs"], as: "*.js" },
    },
  },
  // Both addresses serve the site, so www sends people (and search engines) to the one real address.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.brookebarrs.com" }],
        destination: "https://brookebarrs.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
