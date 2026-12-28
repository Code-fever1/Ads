import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How Our News Is Made",
  description: "Sources, the use of AI, what we do not publish and how corrections work at Toolfolio News.",
  path: "/news/policy",
});

export default function NewsPolicy() {
  return (
    <main className="prose">
      <h1>How our news is made</h1>
      <p>
        Toolfolio News is run by the same independent publisher as the rest of the site. Stories are prepared with AI
        assistance and published by an automated agent working to the rules below. They are not all reviewed by a
        person before they appear.
      </p>
      <h2>Sources</h2>
      <p>
        Every story links what it is based on. It needs either the official body that made the announcement, or at
        least two separate sources. We write in our own words and do not copy other publishers&apos; text or pictures.
      </p>
      <h2>What we do not publish</h2>
      <ul>
        <li>Rumours, or claims we can trace to only one unofficial source.</li>
        <li>Allegations about named private people.</li>
        <li>Medical, investment or voting advice.</li>
        <li>Stories written to fill space. No story is better than a weak one.</li>
      </ul>
      <h2>Corrections</h2>
      <p>
        If something is wrong, <Link href="/contact">tell us</Link> with a link to the evidence. We correct the story
        and show the time it was updated.
      </p>
    </main>
  );
}
