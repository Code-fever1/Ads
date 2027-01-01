import Link from "next/link";
import { Faq } from "@/components/faq";
import { careerPages } from "@/data/career";
import { hubs } from "@/data/hubs";
import { fetchLiveJobs, toBoardJob } from "@/lib/jobs";
import { pageMeta } from "@/lib/seo";
import { shortDate, whereLabel } from "@/lib/display";
import { site } from "@/lib/site";
import { JobsBoard } from "@/components/JobsBoard";

export const revalidate = 7200;

export const metadata = pageMeta({
  title: "Live software jobs",
  description: site.description,
  path: "/",
  absoluteTitle: "Rolepaper · live software jobs",
});

export default async function Home() {
  const live = await fetchLiveJobs(100);
  const preview = live.slice(0, 8);
  const roles = hubs.filter((hub) => hub.kind === "role");
  const geos = hubs.filter((hub) => hub.kind === "geo");

  return (
    <main>
      <section className="front">
        <div>
          <p className="flag">
            Editorial Classifieds Desk · Curated software, machine learning, and electrical engineering openings
            refreshed daily from verified sources.
          </p>
          <h1>Today’s classifieds, fetched live.</h1>
          <p className="essay">
            Rolepaper is an independent engineering classifieds aggregator at toolfolio.page/jobs.
            We index software, machine learning, and electrical engineering roles directly from authoritative
            developer feeds (Remote OK, Himalayas, and Arbeitnow). We strip out recruiter bloat, enforce
            strict 30-day freshness expiries, and link directly to original employer application pages. We
            never harvest resumes, sell applicant data, or scrape spam boards. Search, desk tabs, and the
            remote toggle run in the browser. Refresh reads the same cached snapshot these pages use, rebuilt
            every few hours from those feeds.
          </p>
          <p className="front-actions">
            <Link className="stamp" href="/latest">
              Open the live 100
            </Link>
            <Link className="stamp ghost" href="/remote-jobs">
              Remote roles
            </Link>
          </p>
        </div>
        {preview.length ? (
          <aside className="wire" aria-labelledby="wire-heading">
            <p className="wire-head" id="wire-heading">
              <span>Just in</span>
              <span>{live.length} live listings</span>
            </p>
            <ol>
              {preview.slice(0, 5).map((job) => (
                <li key={job.id}>
                  <a href={job.applyUrl} rel="noopener noreferrer" target="_blank">
                    <span className="wire-title">{job.title}</span>
                    <span className="wire-meta">
                      {job.company} · {whereLabel(job)} · {shortDate(job.postedAt)}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        ) : null}
      </section>

      <h2 className="rule-heading">Latest from the wires</h2>
      <JobsBoard initial={preview.map(toBoardJob)} />

      <nav className="index" aria-label="Browse desks">
        <div>
          <h2>Role desks</h2>
          {roles.slice(0, 12).map((hub) => (
            <Link key={hub.slug} href={hub.path}>
              {hub.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Places</h2>
          {geos.map((hub) => (
            <Link key={hub.slug} href={hub.path}>
              {hub.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Career</h2>
          {careerPages.map((page) => (
            <Link key={page.slug} href={`/career/${page.slug}`}>
              {page.title}
            </Link>
          ))}
        </div>
      </nav>
      <Faq
        items={[
          {
            question: "What is Rolepaper?",
            answer:
              "Rolepaper is an independent job aggregator. We are not the employer. Every listing has a company name, a posted date, and an apply URL that leaves this site.",
          },
          {
            question: "Are these Indeed or LinkedIn jobs?",
            answer:
              "No. Live rows come from public APIs: Remote OK, Himalayas, and Arbeitnow as a fallback. We do not scrape Indeed, LinkedIn, or Glassdoor.",
          },
          {
            question: "How do I apply?",
            answer:
              "Click the job title or Apply. Both open the original posting, where you apply. Rolepaper does not host applications, CVs, or accounts.",
          },
        ]}
      />
    </main>
  );
}
