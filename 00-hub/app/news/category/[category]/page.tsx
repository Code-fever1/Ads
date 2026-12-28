import { notFound } from "next/navigation";
import { JsonLd } from "@/components/chrome";
import { NewsNav } from "@/components/news-nav";
import { StoryList } from "@/components/story-list";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { categoryNames, storiesIn, usedCategories, type Category } from "@/lib/news";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return usedCategories.map((category) => ({ category }));
}

type Props = { params: Promise<{ category: string }> };

async function load(params: Props["params"]) {
  const { category } = await params;
  if (!usedCategories.includes(category as Category)) notFound();
  return { category: category as Category, name: categoryNames[category as Category] };
}

export async function generateMetadata({ params }: Props) {
  const { category, name } = await load(params);
  return pageMeta({
    title: `${name} News`,
    description: `The latest ${name.toLowerCase()} stories for US and UK readers, each with its sources.`,
    path: `/news/category/${category}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category, name } = await load(params);
  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "News", path: "/news" },
          { name, path: `/news/category/${category}` },
        ])}
      />
      <header className="tool-head">
        <h1>{name}</h1>
      </header>
      <NewsNav current={category} />
      <StoryList stories={storiesIn(category).slice(0, 60)} />
    </main>
  );
}
