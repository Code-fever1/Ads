import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { NewsNav } from "@/components/news-nav";
import { StoryList } from "@/components/story-list";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { stories } from "@/lib/news";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "News: Money, Work, Tech and Holidays in the US and UK",
  description:
    "Short, sourced news for the US and UK on tax and pay, jobs, technology, AI and holidays, with links to the official announcements.",
  path: "/news",
});

export default function News() {
  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "News", path: "/news" },
        ])}
      />
      <header className="tool-head">
        <h1>News</h1>
        <p className="lede">
          What changed, what it means for your money and your time, and where it was announced.{" "}
          <Link href="/news/policy">How these stories are made</Link>.
        </p>
      </header>
      <NewsNav />
      <StoryList stories={stories.slice(0, 40)} />
    </main>
  );
}
