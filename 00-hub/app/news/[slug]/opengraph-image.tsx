import { ImageResponse } from "next/og";
import { categoryNames, stories } from "@/lib/news";

export const size = { width: 1200, height: 675 };
export const contentType = "image/png";
export const alt = "Toolfolio News";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

/** A title card drawn for each story, so no one else's photograph is used. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#062a33",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 5, textTransform: "uppercase", color: "#efb262" }}>
          {`Toolfolio News · ${story ? categoryNames[story.category] : ""}`}
        </div>
        <div style={{ fontSize: 66, lineHeight: 1.12, fontWeight: 700 }}>{story?.title ?? "Toolfolio News"}</div>
        <div style={{ fontSize: 28, color: "#cfe3e8" }}>toolfolio.page/news</div>
      </div>
    ),
    size,
  );
}
