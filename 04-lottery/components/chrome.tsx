import Link from "next/link";
import { pages } from "@/data/pages";
import { site, statusLine } from "@/lib/site";

const nav = [
  ["Legal status", "/legal-status"],
  ["Lottery", "/lottery"],
  ["Betting", "/betting"],
  ["Odds", "/odds-and-lines"],
  ["Glossary", "/lottery-betting-glossary"],
] as const;

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function NetworkBar() {
  return (
    <div className="network">
      <p>Toolfolio network</p>
      <nav aria-label="Network sites">
        <a href="https://kiln.toolfolio.page">Kiln · AI tools</a>
        <a href="https://rolepaper.toolfolio.page">Rolepaper · jobs</a>
        <a href="https://toolfolio.page">Apex hub</a>
      </nav>
    </div>
  );
}

export function StatusBanner() {
  return (
    <p className="status" role="status">
      <strong>Not live.</strong> {statusLine}
    </p>
  );
}

export function SiteHeader() {
  return (
    <header className="mast">
      <div className="brand">
        <Link href="/" className="word">
          <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="8" fill="#1E3A8A" />
            <path d="M18 16h10v20l16-20h12L36 34l20 14h-12L28 36v12H18V16z" fill="#F8FAFC" />
          </svg>
          <span>
            {site.name}
            <small>Lottery and betting reference</small>
          </span>
        </Link>
        <p className="tag">{site.tagline}</p>
      </div>
      <nav className="desk-nav" aria-label="Desks">
        {nav.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <p>
        {site.name} is an independent reference on {site.domain}. We are not a lottery operator,
        not a bookmaker, and not a casino. No ticket or wager is offered while legal approvals are
        open. Adults only. If gambling is causing harm, contact a local helpline. In the United
        States, 1-800-GAMBLER. In Great Britain, GamCare 0808 8020 133. Part of{" "}
        <a href="https://toolfolio.page">Toolfolio</a>.
      </p>
      <p className="foot-links">
        <a href="https://toolfolio.page/privacy">Privacy</a>
        <a href="https://toolfolio.page/disclosure">Ads disclosure</a>
        <Link href="/legal-status">Legal status</Link>
        <Link href="/responsible-play">Responsible play</Link>
        <Link href="/about">About</Link>
      </p>
    </footer>
  );
}

export function TopicIndex() {
  return (
    <ul className="topic-list">
      {pages.map((page) => (
        <li key={page.slug}>
          <Link href={`/${page.slug}`}>
            <span>{page.kicker}</span>
            {page.title}
          </Link>
          <p>{page.summary}</p>
        </li>
      ))}
    </ul>
  );
}
