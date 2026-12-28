import type { NextConfig } from "next";

/**
 * toolfolio.page/ai and /jobs are served by the Kiln and Rolepaper apps, which
 * set the matching basePath. Their subdomains are the origins: the .vercel.app
 * addresses redirect or require a login. Override the origins to run locally.
 */
const KILN_ORIGIN = process.env.KILN_ORIGIN ?? "https://kiln.toolfolio.page";
const JOBS_ORIGIN = process.env.JOBS_ORIGIN ?? "https://rolepaper.toolfolio.page";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/ai", destination: `${KILN_ORIGIN}/ai` },
      { source: "/ai/:path+", destination: `${KILN_ORIGIN}/ai/:path+` },
      { source: "/jobs", destination: `${JOBS_ORIGIN}/jobs` },
      { source: "/jobs/:path+", destination: `${JOBS_ORIGIN}/jobs/:path+` },
    ];
  },
  async headers() {
    return [
      {
        source: "/ads.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
};

export default nextConfig;
