type Matchable = {
  title: string;
  company: string;
  location: string;
  tags: string[];
  excerpt: string;
};

export function matchesHub(job: Matchable, keywords: string[]) {
  const blob = `${job.title} ${job.company} ${job.location} ${job.tags.join(" ")} ${job.excerpt}`.toLowerCase();
  return keywords.some((keyword) => blob.includes(keyword.toLowerCase()));
}
