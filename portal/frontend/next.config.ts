import type { NextConfig } from "next";

const laravelApiUrl = (
  process.env.LARAVEL_API_URL ??
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000")
).replace(/\/+$/, "");

if (!laravelApiUrl) {
  throw new Error("LARAVEL_API_URL wajib diatur untuk production.");
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${laravelApiUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
