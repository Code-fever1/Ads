"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { guessRegion, type Region } from "@/components/tools/shared";
import { categories, type Category, type Market, type ToolEntry } from "@/lib/tools";

const regionToMarket: Partial<Record<Region, Market>> = { US: "US", UK: "UK", CA: "CA", AU: "AU", SG: "SG", AE: "AE" };

/**
 * Search box and category filter over every tool. After it mounts, tools made
 * for the visitor's own country (guessed from their time zone) move up.
 */
export function ToolFinder({ tools }: { tools: ToolEntry[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [market, setMarket] = useState<Market | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the browser's time zone
    setMarket(regionToMarket[guessRegion()] ?? null);
  }, []);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = tools.filter((t) => {
      if (cat !== "all" && t.category !== cat) return false;
      if (!term) return true;
      return [t.name, t.short, ...t.keywords].some((s) => s.toLowerCase().includes(term));
    });
    if (!market) return list;
    const local = (t: ToolEntry) => (t.markets.length < 6 && t.markets.includes(market) ? 1 : 0);
    return [...list].sort((a, b) => local(b) - local(a));
  }, [tools, q, cat, market]);

  return (
    <div className="finder">
      <div className="finder-controls">
        <label htmlFor="tool-search" className="sr-only">
          Search tools
        </label>
        <input
          id="tool-search"
          type="search"
          placeholder="Search: mortgage, VAT, paycheck, JSON…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="chips" role="radiogroup" aria-label="Category">
          <button type="button" role="radio" aria-checked={cat === "all"} className={cat === "all" ? "on" : ""} onClick={() => setCat("all")}>
            All
          </button>
          {(Object.keys(categories) as Category[]).map((c) => (
            <button key={c} type="button" role="radio" aria-checked={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
              {categories[c].label}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <ul className="tool-grid">
          {shown.map((t) => (
            <li key={t.slug}>
              <Link href={`/tools/${t.slug}`} className="tool-card">
                <span className="tool-card-cat">{categories[t.category].label}</span>
                <span className="tool-card-name">{t.name}</span>
                <span className="tool-card-short">{t.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="status">No tool matches &ldquo;{q}&rdquo; yet.</p>
      )}
    </div>
  );
}
