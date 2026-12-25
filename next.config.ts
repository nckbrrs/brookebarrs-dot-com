import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are served as static files; functions don't need copies. Without this, the build-time read in
  // src/lib/blur-placeholder.ts makes Next pack all of /public into five functions (400+ MB each).
  outputFileTracingExcludes: { "/*": ["./public/**/*"] },
  images: {
    // Keep resized photos cached for 31 days, not 4 hours. Photos in /public carry no cache
    // lifetime of their own, so on a quiet site most visits would otherwise wait for a fresh resize.
    // (A photo replaced under the same file name can show the old copy for up to that long.)
    minimumCacheTTL: 2678400,
    // Three widths per photo, not Next's 15. Vercel's free plan allows 5,000 resizes a month, shared by
    // every site on the account, and each photo at each width counts. With 500+ photos the defaults used
    // them all, after which photos not already resized stopped loading.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [],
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
