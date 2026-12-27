import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { ToolFinder } from "@/components/tool-finder";
import { itemListJsonLd } from "@/lib/jsonld";
import { getPopularTools } from "@/lib/popularity";
import { activeSeasons } from "@/lib/seasons";
import { pageMeta } from "@/lib/seo";
import { getTool, marketLabels, tools } from "@/lib/tools";

// Re-rendered once a day: seasonal picks follow the calendar and "Most used" follows Analytics.
export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Toolfolio: Free Online Calculators and Tools",
  description:
    "Free calculators for mortgages, loans, savings and take-home pay in the US, UK and Australia, plus VAT and GST, UAE gratuity, currency, JSON and image tools. No sign-up.",
  path: "/",
});

const network = [
  { name: "Kiln", href: "https://kiln.toolfolio.page", blurb: "Independent AI tools directory with dated reviews and comparisons." },
  { name: "Rolepaper", href: "https://rolepaper.toolfolio.page", blurb: "Live software and ML job listings from public APIs." },
  { name: "Lotbook", href: "https://lottery.toolfolio.page", blurb: "Lottery and betting reference. Not an operator." },
];

export default async function Home() {
  const seasons = activeSeasons().slice(0, 3);
  const popular = await getPopularTools();
  const top = popular.slugs.slice(0, 6).map(getTool);

  return (
    <main>
      <JsonLd data={itemListJsonLd(tools)} />

      <section className="hero">
        <p className="kicker">Free · No sign-up · Private</p>
        <h1>Free online calculators and tools</h1>
        <p className="lede">
          Work out a mortgage payment, your take-home pay, VAT or a currency conversion in seconds. Tax figures
          come from official sources and show when we last checked them. File tools run in your browser, so
          nothing is uploaded.
        </p>
      </section>

      {seasons.length ? (
        <section className="season" aria-labelledby="season-heading">
          <h2 id="season-heading">Popular right now</h2>
          <div className="season-list">
            {seasons.map((s) => (
              <div key={s.id} className="season-card">
                <p className="season-title">
                  {s.title}
                  <span className="season-markets">
                    {s.markets.includes("GLOBAL") ? "Worldwide" : s.markets.map((m) => marketLabels[m]).join(", ")}
                  </span>
                </p>
                <p className="season-why">{s.why}</p>
                <ul>
                  {s.tools.map((slug) => {
                    const t = getTool(slug);
                    return (
                      <li key={slug}>
                        <Link href={`/tools/${slug}`}>{t.name}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="popular-heading">
        <h2 id="popular-heading">{popular.source === "analytics" ? "Most used this month" : "Start here"}</h2>
        <ul className="tool-grid">
          {top.map((t) => (
            <li key={t.slug}>
              <Link href={`/tools/${t.slug}`} className="tool-card">
                <span className="tool-card-name">{t.name}</span>
                <span className="tool-card-short">{t.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-heading">
        <h2 id="all-heading">Find a tool</h2>
        <ToolFinder tools={tools} />
      </section>

      <section className="network" aria-labelledby="network-heading">
        <h2 id="network-heading">More from Toolfolio</h2>
        <ul>
          {network.map((s) => (
            <li key={s.name}>
              <a href={s.href}>
                <strong>{s.name}</strong>
              </a>{" "}
              · {s.blurb}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
