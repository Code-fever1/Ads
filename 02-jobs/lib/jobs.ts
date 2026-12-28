import { cache } from "react";
import { unstable_cache } from "next/cache";
import type { BoardJob, Job, JobSource } from "@/lib/types";

export { matchesHub } from "@/lib/match";

const UA = "Rolepaper/1.0 (job aggregator; https://toolfolio.page/jobs)";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30;
const BOARD_LIMIT = 100;
const FETCH_TIMEOUT_MS = 15_000;
/** A shorter board than this, after a source failed, is not worth keeping. */
const MIN_HEALTHY_JOBS = 60;
const PARTIAL_RETRY_MS = 1000 * 60 * 10;
const SCRIPT_BLOCK = /<script[\s\S]*?<\/script>/gi;
const STYLE_BLOCK = /<style[\s\S]*?<\/style>/gi;
const HTML_TAG = /<[^>]+>/g;

const TECH =
  /\b(software|developer|engineer|devops|frontend|front-end|backend|back-end|full[\s-]?stack|sre|python|javascript|typescript|react|node\.?js|golang|rust|java\b|kotlin|swift|ios|android|mobile|data scientist|data engineer|machine learning|ml engineer|ai engineer|cyber|security|electrical|embedded|firmware|cloud|aws|azure|gcp|qa engineer|quality assurance|site reliability|web developer|php|ruby|scala|kubernetes|platform engineer)\b/i;

type Draft = {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  employmentType: string;
  salary: string;
  applyUrl: string;
  source: JobSource;
  sourceLabel: string;
  sourceHome: string;
  postedAt: string;
  expiresAt: string | null;
  tags: string[];
  rawHtml: string;
};

export type JobSnapshot = {
  fetchedAt: string;
  jobs: Job[];
};

function sourceMeta(source: JobSource) {
  if (source === "remoteok") {
    return { sourceLabel: "Remote OK", sourceHome: "https://remoteok.com" };
  }
  if (source === "himalayas") {
    return { sourceLabel: "Himalayas", sourceHome: "https://himalayas.app" };
  }
  return { sourceLabel: "Arbeitnow", sourceHome: "https://www.arbeitnow.com" };
}

function makeId(source: JobSource, raw: string) {
  const cleaned = raw.replace(/https?:\/\//g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${source}-${cleaned.slice(0, 96)}`.toLowerCase();
}

function isoFromEpoch(value: number | string | undefined) {
  if (!value) return new Date().toISOString();
  if (typeof value === "string" && value.includes("T")) return new Date(value).toISOString();
  const n = Number(value);
  if (!Number.isFinite(n)) return new Date().toISOString();
  const ms = n > 10_000_000_000 ? n : n * 1000;
  return new Date(ms).toISOString();
}

function stripHtml(html: string) {
  SCRIPT_BLOCK.lastIndex = 0;
  STYLE_BLOCK.lastIndex = 0;
  HTML_TAG.lastIndex = 0;
  // Some feeds send their markup entity-encoded; decode it first so the tags get stripped.
  const markup = /&lt;\/?[a-z]/i.test(html)
    ? html.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    : html;
  return markup
    .replace(SCRIPT_BLOCK, " ")
    .replace(STYLE_BLOCK, " ")
    .replace(HTML_TAG, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function salaryText(min?: number | null, max?: number | null, currency = "USD") {
  if (!min && !max) return "Not listed";
  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  if (min && max) return `${fmt(min)} – ${fmt(max)}`;
  return fmt((min || max) as number);
}

function stillLive(postedAt: string, expiresAt: string | null, now: number) {
  const posted = new Date(postedAt).getTime();
  if (Number.isFinite(posted) && now - posted > MAX_AGE_MS) return false;
  if (expiresAt && new Date(expiresAt).getTime() < now) return false;
  return true;
}

async function getJson(url: string) {
  const response = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    next: { revalidate: 14400, tags: ["rolepaper-live-jobs"] },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`${url} failed ${response.status}`);
  }
  return response.json();
}

function isTechJob(title: string, tags: string[]) {
  if (TECH.test(title)) return true;
  const strongTags = tags.filter(
    (tag) =>
      TECH.test(tag) &&
      !/^(developer|engineer|engineering|operations|technical)$/i.test(tag.trim()),
  );
  return strongTags.length >= 2;
}

function finalize(draft: Draft): Job {
  const plain = stripHtml(draft.rawHtml);
  return {
    id: draft.id,
    title: draft.title,
    company: draft.company,
    location: draft.location,
    remote: draft.remote,
    employmentType: draft.employmentType,
    salary: draft.salary,
    excerpt: plain.slice(0, 280),
    description: plain.slice(0, 4000),
    applyUrl: draft.applyUrl,
    source: draft.source,
    sourceLabel: draft.sourceLabel,
    sourceHome: draft.sourceHome,
    postedAt: draft.postedAt,
    expiresAt: draft.expiresAt,
    tags: draft.tags,
  };
}

export function toBoardJob(job: Job): BoardJob {
  return {
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    remote: job.remote,
    salary: job.salary,
    excerpt: job.excerpt,
    applyUrl: job.applyUrl,
    sourceLabel: job.sourceLabel,
    sourceHome: job.sourceHome,
    postedAt: job.postedAt,
    tags: job.tags,
  };
}

async function fromRemoteOK(now: number): Promise<Draft[]> {
  const payload = (await getJson("https://remoteok.com/api")) as Record<string, unknown>[];
  const drafts: Draft[] = [];
  for (const row of payload) {
    if (!row.position || row.legal) continue;
    const title = String(row.position);
    const tags = Array.isArray(row.tags) ? row.tags.map(String) : [];
    if (!isTechJob(title, tags)) continue;
    const postedAt = isoFromEpoch(row.date ? String(row.date) : Number(row.epoch));
    if (!stillLive(postedAt, null, now)) continue;
    const meta = sourceMeta("remoteok");
    drafts.push({
      id: makeId("remoteok", String(row.id ?? title)),
      title,
      company: String(row.company ?? "Unknown"),
      location: String(row.location || "Remote"),
      remote: true,
      employmentType: "Full-time",
      salary: salaryText(Number(row.salary_min) || null, Number(row.salary_max) || null),
      applyUrl: String(row.url ?? row.apply_url ?? meta.sourceHome),
      source: "remoteok",
      ...meta,
      postedAt,
      expiresAt: null,
      tags,
      rawHtml: String(row.description ?? ""),
    });
  }
  return drafts;
}

async function fromHimalayas(now: number): Promise<Draft[]> {
  const drafts: Draft[] = [];
  let cursor = "";
  for (let page = 0; page < 8; page += 1) {
    const url = new URL("https://himalayas.app/jobs/api");
    url.searchParams.set("limit", "20");
    if (cursor) url.searchParams.set("nextCursor", cursor);
    const payload = (await getJson(url.toString())) as {
      nextCursor?: string;
      jobs?: Record<string, unknown>[];
    };
    for (const row of payload.jobs ?? []) {
      const title = String(row.title ?? "");
      const tags = [
        ...(Array.isArray(row.categories) ? row.categories.map(String) : []),
        ...(Array.isArray(row.parentCategories) ? row.parentCategories.map(String) : []),
      ];
      if (!isTechJob(title, tags)) continue;
      const postedAt = isoFromEpoch(Number(row.pubDate));
      const expiresAt = row.expiryDate ? isoFromEpoch(Number(row.expiryDate)) : null;
      if (!stillLive(postedAt, expiresAt, now)) continue;
      const location = Array.isArray(row.locationRestrictions)
        ? row.locationRestrictions.map(String).join(", ") || "Remote"
        : "Remote";
      drafts.push({
        id: makeId("himalayas", String(row.guid ?? title)),
        title,
        company: String(row.companyName ?? "Unknown"),
        location,
        remote: true,
        employmentType: String(row.employmentType ?? "Full-time"),
        salary: salaryText(
          (row.minSalary as number) || null,
          (row.maxSalary as number) || null,
          String(row.currency ?? "USD"),
        ),
        applyUrl: String(row.applicationLink ?? row.guid ?? ""),
        source: "himalayas",
        ...sourceMeta("himalayas"),
        postedAt,
        expiresAt,
        tags,
        rawHtml: String(row.description ?? row.excerpt ?? ""),
      });
    }
    cursor = payload.nextCursor ?? "";
    if (!cursor) break;
  }
  return drafts;
}

async function fromArbeitnow(now: number): Promise<Draft[]> {
  const payload = (await getJson("https://www.arbeitnow.com/api/job-board-api?page=1")) as {
    data?: Record<string, unknown>[];
  };
  const drafts: Draft[] = [];
  for (const row of payload.data ?? []) {
    const title = String(row.title ?? "");
    const tags = Array.isArray(row.tags) ? row.tags.map(String) : [];
    const types = Array.isArray(row.job_types) ? row.job_types.map(String) : [];
    const allTags = [...tags, ...types];
    if (!isTechJob(title, allTags)) continue;
    const postedAt = isoFromEpoch(Number(row.created_at));
    if (!stillLive(postedAt, null, now)) continue;
    drafts.push({
      id: makeId("arbeitnow", String(row.slug ?? title)),
      title,
      company: String(row.company_name ?? "Unknown"),
      location: String(row.location ?? ""),
      remote: Boolean(row.remote),
      employmentType: types.join(", ") || "Unspecified",
      salary: "Not listed",
      applyUrl: String(row.url ?? ""),
      source: "arbeitnow",
      ...sourceMeta("arbeitnow"),
      postedAt,
      expiresAt: null,
      tags: allTags,
      rawHtml: String(row.description ?? ""),
    });
  }
  return drafts;
}

function dedupe(jobs: Draft[]) {
  const seen = new Set<string>();
  const out: Draft[] = [];
  for (const job of jobs) {
    const key = `${job.title.toLowerCase()}|${job.company.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(job);
  }
  return out;
}

/** Runs one source, retrying once. A failure is logged, never silent. */
async function fromSource(name: JobSource, load: () => Promise<Draft[]>): Promise<Draft[] | null> {
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      return await load();
    } catch (error) {
      if (attempt === 2) console.error(`[rolepaper] ${name} feed failed`, error);
      else await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }
  return null;
}

async function loadLiveJobs(limit = BOARD_LIMIT): Promise<{ jobs: Job[]; degraded: boolean }> {
  const now = Date.now();
  const primary = await Promise.all([
    fromSource("remoteok", () => fromRemoteOK(now)),
    fromSource("himalayas", () => fromHimalayas(now)),
  ]);
  const merged: Draft[] = primary.flatMap((drafts) => drafts ?? []);
  let failed = primary.includes(null);
  if (merged.length < limit) {
    const extra = await fromSource("arbeitnow", () => fromArbeitnow(now));
    if (extra) merged.push(...extra);
    else failed = true;
  }
  const jobs = dedupe(merged)
    .sort((a, b) => +new Date(b.postedAt) - +new Date(a.postedAt))
    .slice(0, limit)
    .map(finalize);
  return { jobs, degraded: failed && jobs.length < MIN_HEALTHY_JOBS };
}

/** Thrown so a short board is never cached over a good one. */
class PartialFeed extends Error {
  constructor(readonly snapshot: JobSnapshot) {
    super(`job feed incomplete: ${snapshot.jobs.length} listings`);
  }
}

// Only used while there is no good snapshot yet, so a build does not hammer the sources.
let recentPartial: { at: number; snapshot: JobSnapshot } | null = null;

const loadCachedSnapshot = unstable_cache(
  async (): Promise<JobSnapshot> => {
    if (recentPartial && Date.now() - recentPartial.at < PARTIAL_RETRY_MS) {
      throw new PartialFeed(recentPartial.snapshot);
    }
    const { jobs, degraded } = await loadLiveJobs(BOARD_LIMIT);
    const snapshot = { fetchedAt: new Date().toISOString(), jobs };
    if (degraded) {
      recentPartial = { at: Date.now(), snapshot };
      // Next keeps serving the last good entry when a refresh throws.
      throw new PartialFeed(snapshot);
    }
    recentPartial = null;
    return snapshot;
  },
  ["rolepaper-live-jobs-v3"],
  { revalidate: 14400, tags: ["rolepaper-live-jobs"] },
);

/** One normalized ≤100-job snapshot, shared by every page, sitemap, feed, and API route. */
export const getJobSnapshot = cache(async (): Promise<JobSnapshot> => {
  let snapshot: JobSnapshot;
  try {
    snapshot = await loadCachedSnapshot();
  } catch (error) {
    if (!(error instanceof PartialFeed)) throw error;
    snapshot = error.snapshot;
  }
  // A kept snapshot can age past the 30-day limit while a source is down.
  const now = Date.now();
  return { ...snapshot, jobs: snapshot.jobs.filter((job) => stillLive(job.postedAt, job.expiresAt, now)) };
});

export async function fetchLiveJobs(limit = BOARD_LIMIT): Promise<Job[]> {
  const { jobs } = await getJobSnapshot();
  return limit >= jobs.length ? jobs : jobs.slice(0, limit);
}

export async function fetchJobById(id: string) {
  const { jobs } = await getJobSnapshot();
  return jobs.find((job) => job.id === id) ?? null;
}
