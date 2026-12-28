import Link from "next/link";
import { categoryNames, usedCategories } from "@/lib/news";

export function NewsNav({ current }: { current?: string }) {
  return (
    <nav className="news-nav" aria-label="News sections">
      <Link href="/news" className={current ? "" : "on"}>
        Latest
      </Link>
      {usedCategories.map((c) => (
        <Link key={c} href={`/news/category/${c}`} className={current === c ? "on" : ""}>
          {categoryNames[c]}
        </Link>
      ))}
    </nav>
  );
}
