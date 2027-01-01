import type { NextConfig } from "next";

/**
 * toolfolio.page/ai and /jobs are served by the Kiln and Rolepaper apps, which
 * set the matching basePath. Their subdomains are the origins: the .vercel.app
 * addresses redirect or require a login. Override the origins to run locally.
 */
const KILN_ORIGIN = process.env.KILN_ORIGIN ?? "https://kiln.toolfolio.page";
const JOBS_ORIGIN = process.env.JOBS_ORIGIN ?? "https://rolepaper.toolfolio.page";

/**
 * Salary pages removed on 1 January 2027 go to the matching calculator. The redirects
 * are temporary (307) because an amount can return: see lib/salaries.ts.
 */
const removedSalaryPages = [
  {
    country: "uk",
    calculator: "uk-take-home-pay-calculator",
    salaries: [
      20, 22, 23, 24, 26, 27, 28, 29, 31, 32, 33, 34, 36, 37, 38, 39, 42, 44, 45, 47, 48, 52, 55, 58, 65, 75, 80, 85, 90,
      95, 110, 120, 125, 130, 150, 200,
    ],
    hourly: [12, 14, 16, 17, 18, 19, 22, 25, 30],
  },
  {
    country: "us",
    calculator: "us-paycheck-calculator",
    salaries: [
      30, 35, 45, 52, 55, 58, 62, 65, 68, 70, 72, 78, 85, 90, 95, 105, 110, 115, 125, 130, 140, 160, 175, 180, 200, 250,
      300,
    ],
    hourly: [12, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 30, 32, 35, 38, 40, 45, 50],
  },
  {
    country: "au",
    calculator: "australia-pay-calculator",
    salaries: [45, 48, 50, 52, 55, 58, 62, 65, 68, 72, 75, 78, 85, 88, 95, 110, 130, 140, 160, 200, 250],
    hourly: [],
  },
];

const salaryRedirects = removedSalaryPages.flatMap(({ country, calculator, salaries, hourly }) => {
  const destination = `/tools/${calculator}`;
  const yearly = salaries.map((n) => n * 1000).join("|");
  return [
    { source: `/salary/${country}/:amount(${yearly})-after-tax`, destination, permanent: false },
    ...(hourly.length
      ? [{ source: `/salary/${country}/:rate(${hourly.join("|")})-an-hour`, destination, permanent: false }]
      : []),
  ];
});

const nextConfig: NextConfig = {
  async redirects() {
    return salaryRedirects;
  },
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
