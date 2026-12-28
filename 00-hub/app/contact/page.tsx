import { pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Toolfolio",
  description: "Report a wrong figure or a broken tool, suggest a new calculator, or ask a privacy question.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="prose">
      <h1>Contact</h1>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <ul>
        <li>A wrong result or an out-of-date figure: include the page address and what you expected.</li>
        <li>A tool you would like to see.</li>
        <li>A privacy question, or a request about data we may hold.</li>
      </ul>
      <p>We do not give personal tax, legal or financial advice.</p>
    </main>
  );
}
