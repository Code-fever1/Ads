import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/chrome";
import { StoryList } from "@/components/story-list";
import { breadcrumbJsonLd, newsArticleJsonLd } from "@/lib/jsonld";
import { categoryNames, newsDate, stories } from "@/lib/news";
import { pageMeta } from "@/lib/seo";
import { getTool, tools } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function load(params: Props["params"]) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();
  return story;
}

export async function generateMetadata({ params }: Props) {
  const story = await load(params);
  return pageMeta({
    title: story.title,
    description: story.description,
    path: `/news/${story.slug}`,
    type: "article",
    image: `/news/${story.slug}/opengraph-image`,
  });
}

/** A readable name for a link to one of our own pages. */
function linkName(path: string): string {
  const slug = path.split("/").pop() ?? "";
  if (path.startsWith("/tools/") && tools.some((t) => t.slug === slug)) return getTool(slug).name;
  if (path.startsWith("/holidays/")) return "Holiday dates and calendar";
  if (path.startsWith("/salary/")) return "Salary after tax, in full";
  if (path.startsWith("/days-until/")) return "Countdown to the date";
  return slug.replaceAll("-", " ");
}

export default async function StoryPage({ params }: Props) {
  const story = await load(params);
  const more = stories.filter((s) => s.slug !== story.slug).slice(0, 4);

  return (
    <main className="tool-page">
      <JsonLd data={newsArticleJsonLd(story)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "News", path: "/news" },
          { name: story.title, path: `/news/${story.slug}` },
        ])}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden>›</span> <Link href="/news">News</Link>{" "}
        <span aria-hidden>›</span>{" "}
        <Link href={`/news/category/${story.category}`}>{categoryNames[story.category]}</Link>
      </nav>

      <article className="story">
        <header className="tool-head">
          <h1>{story.title}</h1>
          <p className="lede">{story.description}</p>
          <p className="meta-line">
            Toolfolio News Desk · Published <time dateTime={story.published}>{newsDate(story.published)}</time>
            {story.updated ? (
              <>
                {" "}
                · Updated <time dateTime={story.updated}>{newsDate(story.updated)}</time>
              </>
            ) : null}
          </p>
        </header>

        <aside className="key-points" aria-label="Key points">
          <ul>
            {story.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>

        <div className="guide">
          {story.body.map((block, i) =>
            block.h2 ? (
              <h2 key={i}>{block.h2}</h2>
            ) : block.list ? (
              <ul key={i}>
                {block.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{block.p}</p>
            ),
          )}
        </div>

        <AdSlot name="news-end" />

        <section className="sources" aria-labelledby="sources-heading">
          <h2 id="sources-heading">Sources</h2>
          <ul>
            {story.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="nofollow noopener" target="_blank">
                  {source.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="small">
            Prepared with AI assistance from the sources above. <Link href="/news/policy">How these stories are made</Link>.
            Found an error? <Link href="/contact">Tell us</Link>.
          </p>
        </section>
      </article>

      {story.related.length ? (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading">Work it out</h2>
          <ul className="link-grid">
            {story.related.map((path) => (
              <li key={path}>
                <Link href={path} className="link-card">
                  <strong>{linkName(path)}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {more.length ? (
        <section aria-labelledby="more-heading">
          <h2 id="more-heading">More news</h2>
          <StoryList stories={more} />
        </section>
      ) : null}
    </main>
  );
}
