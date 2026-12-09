import { getJobSnapshot, toBoardJob } from "@/lib/jobs";

export const revalidate = 3600;

export async function GET() {
  const snapshot = await getJobSnapshot();
  const jobs = snapshot.jobs.map(toBoardJob);
  return Response.json(
    {
      fetchedAt: snapshot.fetchedAt,
      count: jobs.length,
      jobs,
      note: "Cached Rolepaper snapshot of public APIs. Not a live upstream pull, and not a scrape of Indeed or LinkedIn.",
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
