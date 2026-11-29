import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { processMarkdown } from "./content";

const NEWS_DIR = path.join(
  process.env.CONTENT_DIR || path.join(process.cwd(), "content"),
  "news"
);

/** The name every issue title starts with. */
export const NEWSLETTER_NAME = "Fergulati Finds";

/* ─── Visuals an issue can attach to a story (frontmatter `visuals`) ─── */

export interface StatsVisual {
  type: "stats";
  items: { value: string; label: string }[];
}
export interface BarsVisual {
  type: "bars";
  title?: string;
  /** `value` sets the bar length; `display` is the text shown. */
  items: { label: string; value: number; display: string; highlight?: boolean }[];
  note?: string;
}
export interface ShareVisual {
  type: "share";
  percent: number;
  display: string;
  label: string;
  rest?: string;
}
export interface StepsVisual {
  type: "steps";
  title?: string;
  items: { when: string; what: string }[];
}
/** Parts of a whole. Values are in any one unit; the ring is drawn from their sum. */
export interface DonutVisual {
  type: "donut";
  title?: string;
  center?: { value: string; label?: string };
  items: { label: string; value: number; display: string }[];
  note?: string;
}
/** Vertical columns for comparing a handful of figures. */
export interface ColumnsVisual {
  type: "columns";
  title?: string;
  items: { label: string; value: number; display: string; highlight?: boolean }[];
  note?: string;
}
/** A line through a few dated figures. `x` (0 to 1) places a point in time; left out, points are evenly spaced. */
export interface LineVisual {
  type: "line";
  title?: string;
  points: { label: string; value: number; display: string; x?: number }[];
  note?: string;
}
export type Visual =
  | StatsVisual
  | BarsVisual
  | ShareVisual
  | StepsVisual
  | DonutVisual
  | ColumnsVisual
  | LineVisual;

export interface IssueStory {
  id: string;
  number: number;
  title: string;
  html: string;
  visuals: Visual[];
}

export interface QuickStat {
  label: string;
  /** The headline figure pulled out of the line, when it has one. */
  value?: string;
  text: string;
}

export interface IssueSummary {
  slug: string;
  /** 1 for the first issue ever published, counting up by date. */
  number: number;
  /** The title without the newsletter name or the date, e.g. "Weekly Crypto Roundup". */
  edition: string;
  date?: string;
  headline: string;
  description?: string;
  readMinutes: number;
}

export interface Issue extends IssueSummary {
  kicker?: string;
  coverStats: { value: string; label: string }[];
  introHtml: string;
  stories: IssueStory[];
  deepDive?: { title: string; html: string; visuals: Visual[] };
  quickStats: QuickStat[];
  sourcesHtml?: string;
  disclaimerHtml?: string;
}

const unescape = (text: string) => text.replace(/\\\$/g, "$").trim();

function editionOf(title: string): string {
  return title
    .replace(new RegExp(`^${NEWSLETTER_NAME}\\s*[—–:-]\\s*`), "")
    .replace(/,?\s*(Week of\s+)?[A-Z][a-z]+ \d{1,2},? \d{4}.*$/, "")
    .trim();
}

function isIssue(data: Record<string, unknown>): boolean {
  return typeof data.title === "string" && data.title.startsWith(NEWSLETTER_NAME);
}

interface RawIssue {
  slug: string;
  data: Record<string, unknown>;
  body: string;
}

function readIssues(): RawIssue[] {
  if (!fs.existsSync(NEWS_DIR)) return [];
  return fs
    .readdirSync(NEWS_DIR)
    .filter((name) => name.endsWith(".md") && name !== "index.md")
    .map((name) => {
      const { data, content } = matter(fs.readFileSync(path.join(NEWS_DIR, name), "utf-8"));
      return { slug: name.replace(/\.md$/, ""), data, body: content };
    })
    .filter((issue) => isIssue(issue.data))
    .sort((a, b) => {
      const byDate =
        new Date(String(a.data.date)).getTime() - new Date(String(b.data.date)).getTime();
      return byDate || a.slug.localeCompare(b.slug);
    });
}

function firstStoryTitle(body: string): string | undefined {
  const heading = body.match(/^##\s+(?:\d+\.\s*)?(.+)$/m)?.[1];
  return heading ? unescape(heading) : undefined;
}

function summarize(raw: RawIssue, index: number): IssueSummary {
  const title = String(raw.data.title);
  const date = raw.data.date
    ? new Date(raw.data.date as string | Date).toISOString().slice(0, 10)
    : undefined;
  return {
    slug: raw.slug,
    number: index + 1,
    edition: editionOf(title) || "Weekly Crypto Newsletter",
    date,
    headline:
      (raw.data.coverHeadline as string | undefined) || firstStoryTitle(raw.body) || title,
    description: raw.data.description as string | undefined,
    readMinutes: Math.max(1, Math.round(raw.body.split(/\s+/).length / 230)),
  };
}

/** Every issue, newest first. */
export function getIssueSummaries(): IssueSummary[] {
  return readIssues().map(summarize).reverse();
}

/** Pulls the lead figure out of a Quick Stats line, e.g. "$4 billion" or "25.22%". */
function leadFigure(text: string): string | undefined {
  const match = text.match(
    /\$\d[\d,.]*\d?(?:\s?(?:trillion|billion|million))?|\d[\d,.]*\d?\s?(?:%|percent|times|ms)|\d[\d,.]*\d?\s(?:trillion|billion|million)/i
  )?.[0];
  if (!match) return undefined;
  return match
    .replace(/\s?trillion/i, "T")
    .replace(/\s?billion/i, "B")
    .replace(/\s?million/i, "M")
    .replace(/\s?percent/i, "%")
    .replace(/\s?times/i, "x");
}

function parseQuickStats(md: string): QuickStat[] {
  return md
    .split(/\n{2,}/)
    .map((line) => unescape(line.replace(/^[-*]\s+/, "").replace(/\*\*/g, "")))
    .filter((line) => line.includes(":"))
    .map((line) => {
      const cut = line.indexOf(":");
      const text = line.slice(cut + 1).trim();
      return { label: line.slice(0, cut).trim(), text, value: leadFigure(text) };
    });
}

/**
 * Splits a markdown issue into its parts: intro, numbered stories, deep dive,
 * quick stats, disclaimer and sources. Returns null for anything that is not a
 * newsletter issue, so the caller can fall back to the plain article layout.
 */
export async function getIssue(slug: string): Promise<Issue | null> {
  const all = readIssues();
  const index = all.findIndex((issue) => issue.slug === slug);
  if (index === -1) return null;
  const raw = all[index];
  const visuals = (raw.data.visuals ?? {}) as Record<string, Visual | Visual[]>;
  // A story can carry one visual or a list of them.
  const visualsFor = (key: string): Visual[] => {
    const entry = visuals[key];
    return entry ? (Array.isArray(entry) ? entry : [entry]) : [];
  };

  // Text before the first "## " heading is the intro; drop its "Week of" line.
  const parts = raw.body.split(/^(?=##\s)/m);
  const introMd = parts[0].replace(/^###\s+Week of.*$/m, "").replace(/^---\s*$/gm, "");

  const stories: IssueStory[] = [];
  let deepDive: Issue["deepDive"];
  let quickStats: QuickStat[] = [];
  let sourcesHtml: string | undefined;
  let disclaimerHtml: string | undefined;

  for (const part of parts.slice(1)) {
    const newline = part.indexOf("\n");
    const heading = unescape(part.slice(0, newline).replace(/^##\s+/, ""));
    let md = part.slice(newline + 1);

    // The sources list and the disclaimer trail whichever section comes last.
    const sourcesAt = md.search(/^\*\*Sources[^\n]*\*\*/m);
    if (sourcesAt !== -1) {
      sourcesHtml = await processMarkdown(md.slice(sourcesAt).replace(/^\*\*Sources[^\n]*\*\*/, ""));
      md = md.slice(0, sourcesAt);
    }
    const disclaimer = md.match(/^\*[^*\n]*informational purposes[^*\n]*\*\s*$/m);
    if (disclaimer) {
      disclaimerHtml = await processMarkdown(disclaimer[0]);
      md = md.replace(disclaimer[0], "");
    }
    md = md.replace(/^---\s*$/gm, "");

    if (/^quick stats/i.test(heading)) {
      quickStats = parseQuickStats(md);
    } else if (/^deep dive/i.test(heading)) {
      deepDive = {
        title: heading.replace(/^deep dive\s*[:—–-]?\s*/i, ""),
        html: await processMarkdown(md),
        visuals: visualsFor("deepDive"),
      };
    } else {
      const numbered = heading.match(/^(\d+)\.\s*(.+)$/);
      const number = numbered ? Number(numbered[1]) : stories.length + 1;
      stories.push({
        id: `story-${number}`,
        number,
        title: numbered ? numbered[2] : heading,
        html: await processMarkdown(md),
        visuals: visualsFor(String(number)),
      });
    }
  }

  // An issue with no recognisable stories keeps the plain article layout.
  if (stories.length === 0) return null;

  const curated = raw.data.coverStats as Issue["coverStats"] | undefined;
  const coverStats =
    curated ??
    quickStats
      .filter((stat) => stat.value)
      .slice(0, 3)
      .map((stat) => ({ value: stat.value!, label: stat.label }));

  return {
    ...summarize(raw, index),
    kicker: raw.data.coverKicker as string | undefined,
    coverStats,
    introHtml: await processMarkdown(introMd),
    stories,
    deepDive,
    quickStats,
    sourcesHtml,
    disclaimerHtml,
  };
}
