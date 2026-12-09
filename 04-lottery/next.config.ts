import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      { source: "/legal", destination: "/legal-status", permanent: true },
      { source: "/lotto", destination: "/lottery", permanent: true },
      { source: "/wager", destination: "/betting", permanent: true },
      { source: "/wagering", destination: "/betting", permanent: true },
      { source: "/online-betting", destination: "/betting", permanent: true },
      { source: "/sportsbook", destination: "/sports-betting", permanent: true },
      { source: "/live-betting", destination: "/fixed-odds-and-exchanges", permanent: true },
      { source: "/in-play", destination: "/fixed-odds-and-exchanges", permanent: true },
      { source: "/slots", destination: "/casino-games", permanent: true },
      { source: "/casino", destination: "/casino-games", permanent: true },
      { source: "/odds", destination: "/odds-and-lines", permanent: true },
      { source: "/jackpot", destination: "/jackpots", permanent: true },
      { source: "/raffle", destination: "/raffles-and-sweepstakes", permanent: true },
      { source: "/sweepstakes", destination: "/raffles-and-sweepstakes", permanent: true },
      { source: "/bingo", destination: "/keno-and-bingo", permanent: true },
      { source: "/keno", destination: "/keno-and-bingo", permanent: true },
      { source: "/parlay", destination: "/parlays", permanent: true },
      { source: "/accumulator", destination: "/parlays", permanent: true },
      { source: "/racing", destination: "/horse-racing", permanent: true },
      { source: "/syndicate", destination: "/pools-and-syndicates", permanent: true },
      { source: "/responsible-gambling", destination: "/responsible-play", permanent: true },
      { source: "/glossary", destination: "/lottery-betting-glossary", permanent: true },
    ];
  },
};

export default nextConfig;
