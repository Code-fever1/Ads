import type { Metadata } from "next";

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  image = "/opengraph-image",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
}): Metadata {
  const url = `https://toolfolio.page${path === "/" ? "" : path}`;
  // Named here because a page's own openGraph block replaces the inherited one, image included.
  const images = [{ url: image, width: 1200, height: image === "/opengraph-image" ? 630 : 675 }];
  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(path.startsWith("/news") ? { types: { "application/rss+xml": "/news/feed.xml" } } : {}),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Toolfolio",
      locale: "en_US",
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
