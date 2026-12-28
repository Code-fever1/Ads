import Link from "next/link";
import { categoryNames, newsDate, type Story } from "@/lib/news";

export function StoryList({ stories }: { stories: Story[] }) {
  return (
    <ul className="story-list">
      {stories.map((story) => (
        <li key={story.slug}>
          <p className="story-meta">
            <span>{categoryNames[story.category]}</span>
            <time dateTime={story.published}>{newsDate(story.published)}</time>
          </p>
          <h2>
            <Link href={`/news/${story.slug}`}>{story.title}</Link>
          </h2>
          <p>{story.description}</p>
        </li>
      ))}
    </ul>
  );
}
