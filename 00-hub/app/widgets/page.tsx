import Link from "next/link";
import { JsonLd } from "@/components/chrome";
import { CopyButton } from "@/components/copy-button";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { embedCode, widgets } from "@/lib/widgets";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Free Calculator Widgets for Your Website",
  description:
    "Embed a free take-home pay, mortgage, stamp duty, percentage or date calculator on your own site. Copy one snippet. No sign-up.",
  path: "/widgets",
});

export default function Widgets() {
  return (
    <main className="tool-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Toolfolio", path: "/" },
          { name: "Widgets", path: "/widgets" },
        ])}
      />
      <header className="tool-head">
        <h1>Free calculator widgets for your website</h1>
        <p className="lede">
          Copy the code and paste it into your page. It is free, needs no account, and the embedded calculator runs in
          your visitor&apos;s browser without our analytics. Keep the small credit line underneath.
        </p>
      </header>
      {widgets.map((w) => {
        const tool = getTool(w.slug);
        const code = embedCode(w.slug, tool.name, w.height);
        return (
          <section key={w.slug} aria-labelledby={w.slug}>
            <h2 id={w.slug}>{tool.name}</h2>
            <p>
              {tool.short} <Link href={`/embed/${w.slug}`}>Preview</Link>
            </p>
            <pre className="code out">{code}</pre>
            <CopyButton text={code} />
          </section>
        );
      })}
    </main>
  );
}
