import type { NextConfig } from "next";

// The old subdomain forwards to toolfolio.page/jobs. Paths under /jobs stay served,
// because toolfolio.page reaches this app through them (so the old /jobs list shows
// the new home, with its canonical address).
const oldHost = [{ type: "host" as const, value: "rolepaper.toolfolio.page" }];

const nextConfig: NextConfig = {
  basePath: "/jobs",
  async headers() {
    return [
      {
        source: "/llms.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/", has: oldHost, destination: "https://toolfolio.page/jobs", basePath: false, permanent: true },
      {
        source: "/:path((?!jobs(?:/|$)|_next/).+)",
        has: oldHost,
        destination: "https://toolfolio.page/jobs/:path",
        basePath: false,
        permanent: true,
      },
      // Job pages were removed: each listing now links straight to the original posting.
      { source: "/job/:id", destination: "/latest", permanent: true },
      {
        source: "/electrical-jobs",
        destination: "/electrical-engineer-jobs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
