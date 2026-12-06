import type { NextConfig } from "next"

const laravelApiUrl = (
  process.env.LARAVEL_API_URL ??
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000")
).replace(/\/+$/, "")

if (!laravelApiUrl) {
  throw new Error("LARAVEL_API_URL wajib diatur untuk production.")
}
const portalApiEndpoints = [
  "auth/csrf",
  "auth/login",
  "auth/me",
  "auth/logout",
  "school/report",
  "health",
  "state",
  "schools",
  "matrix",
  "rekap",
  "temp",
  "live-score",
  "public/live-score",
  "scores/draft",
  "scores/submit",
  "scores/drafts",
  "scores/unlock",
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.11.114"],
  async rewrites() {
    return [
      ...portalApiEndpoints.map((endpoint) => ({
        source: `/api/${endpoint}`,
        destination: `${laravelApiUrl}/api/${endpoint}`,
      })),
      {
        source: "/portal.html",
        destination: "/portal",
      },
    ]
  },
}

export default nextConfig
