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
/**
 * Daily closing prices for one market, read from the saved Coinbase candles in
 * data/prices/coinbase (refresh them with scripts/prices/fetch-coinbase.mjs).
 * Frontmatter names the market and the date range; `days` is filled in when
 * the issue is loaded and should not be written by hand.
 */
export interface PriceVisual {
  type: "price";
  /** A Coinbase product id such as BTC-USD or ETH-USD. */
  product: string;
  title?: string;
  /** First and last UTC day to draw, as YYYY-MM-DD. */
  from: string;
  to: string;
  /** Days to call out on the line, such as a crash low. */
  marks?: { date: string; label: string }[];
  note?: string;
  days?: { date: string; close: number }[];
}
export type Visual =
  | PriceVisual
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
  /**
   * `access: paid` in frontmatter. The repo is public, so a paid issue's file
   * holds only its free preview; the paid part is served by the paywall
   * server (see lib/subscription.ts).
   */
  paid: boolean;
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
  /**
   * Set for issues that do not follow the numbered story format. The whole
   * issue is then one styled article, with `sections` as its contents list.
   */
  bodyHtml?: string;
  sections?: { id: string; title: string }[];
  /** Paid issues: titles of the stories held back for subscribers (frontmatter `locked`). */
  locked: string[];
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

/** True when every "## " heading is a numbered story, the deep dive or the quick stats. */
function isStandard(body: string, paid = false): boolean {
  const headings = [...body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1]);
  const numbered = headings.filter((h) => /^\d+\.\s/.test(h)).length;
  return (
    // A paid preview may carry just the first story.
    numbered >= (paid ? 1 : 3) &&
    headings.every((h) => /^\d+\.\s/.test(h) || /^(deep dive|quick stats)/i.test(h))
  );
}

const stripTags = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x26;/g, "&").trim();

/** Headings of one level, with the ids rehype-slug gave them. */
function headingsOf(html: string, level: 2 | 3) {
  const found = html.matchAll(new RegExp(`<h${level} id="([^"]+)">([\\s\\S]*?)</h${level}>`, "g"));
  return [...found].map((m) => ({ id: m[1], title: stripTags(m[2]).replace(/\\$/, "").trim() }));
}

/** An issue in any other shape: the whole body becomes one styled article. */
async function freeform(raw: RawIssue, index: number): Promise<Issue> {
  let md = raw.body;
  let sourcesHtml: string | undefined;
  const sourcesAt = md.search(/^(\*\*Sources[^\n]*\*\*|#{2,4}\s+(Research )?Sources[^\n]*)$/m);
  if (sourcesAt !== -1) {
    sourcesHtml = await processMarkdown(md.slice(sourcesAt).replace(/^[^\n]*\n/, ""));
    md = md.slice(0, sourcesAt);
  }
  // The cover already carries the name and the date; drop a repeated date line.
  md = md.replace(/^#{2,3}\s+(Week of\s+)?[A-Z][a-z]+ \d{1,2}[^\n]*\d{4}\s*$/m, "");
  const bodyHtml = await processMarkdown(md);
  const h2 = headingsOf(bodyHtml, 2);
  const sections = h2.length >= 3 ? h2 : headingsOf(bodyHtml, 3);
  return {
    ...summarize(raw, index),
    ...paywallOf(raw),
    kicker: raw.data.coverKicker as string | undefined,
    coverStats: (raw.data.coverStats as Issue["coverStats"] | undefined) ?? [],
    introHtml: "",
    stories: [],
    quickStats: [],
    sourcesHtml,
    bodyHtml,
    sections: sections.length >= 3 && sections.length <= 14 ? sections : [],
  };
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
    // A paid issue's file is only its preview, so it can state the full length.
    readMinutes:
      Number(raw.data.readMinutes) ||
      Math.max(1, Math.round(raw.body.split(/\s+/).length / 230)),
    paid: raw.data.access === "paid",
  };
}

/** The paywall fields of an issue, shared by both layouts. */
function paywallOf(raw: RawIssue): Pick<Issue, "locked"> {
  const locked = raw.data.locked;
  return {
    locked: Array.isArray(locked) ? locked.map((title) => unescape(String(title))) : [],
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

const PRICES_DIR = path.join(process.cwd(), "data", "prices", "coinbase");

/** Attaches the saved daily closes a price chart asks for. A missing file or an empty range fails the build rather than drawing a blank chart. */
/** YAML turns an unquoted 2026-11-08 into a Date; either spelling works. */
const isoDay = (value: unknown) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : String(value);

function withPrices(visual: PriceVisual): PriceVisual {
  const file = path.join(PRICES_DIR, `${visual.product}.json`);
  if (!fs.existsSync(file)) throw new Error(`No saved Coinbase prices for ${visual.product} (${file})`);
  const from = isoDay(visual.from);
  const to = isoDay(visual.to);
  const marks = visual.marks?.map((mark) => ({ ...mark, date: isoDay(mark.date) }));
  const saved = JSON.parse(fs.readFileSync(file, "utf8")) as { days: { date: string; close: number }[] };
  const days = saved.days
    .filter((d) => d.date >= from && d.date <= to)
    .map((d) => ({ date: d.date, close: d.close }));
  if (days.length < 2) throw new Error(`Saved ${visual.product} prices do not cover ${from} to ${to}`);
  for (const mark of marks ?? []) {
    if (!days.some((d) => d.date === mark.date)) throw new Error(`${visual.product} mark ${mark.date} is outside ${from} to ${to}`);
  }
  return { ...visual, from, to, marks, days };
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
  return parseIssue(all[index], index);
}

/**
 * Reads the full text of a paid issue from a file kept outside this public
 * repo, numbered like its published preview. Used only by the paywall publish
 * script (scripts/paywall), never by the site build.
 */
export async function getFullPaidIssue(file: string, slug: string): Promise<Issue> {
  const { data, content } = matter(fs.readFileSync(file, "utf-8"));
  const index = readIssues().findIndex((issue) => issue.slug === slug);
  if (index === -1) throw new Error(`Publish the preview content/news/${slug}.md first`);
  return parseIssue({ slug, data: { ...data, access: "full" }, body: content }, index);
}

async function parseIssue(raw: RawIssue, index: number): Promise<Issue> {
  if (raw.data.access === "paid" && /^##\s+(deep dive|quick stats)/im.test(raw.body)) {
    // The repo is public: a paid section committed here is free to anyone on GitHub.
    throw new Error(
      `${raw.slug} is a paid issue but its file holds a paid section (Deep dive or Quick stats). ` +
        "Keep only the free preview in the file and list the rest under `locked`."
    );
  }
  if (!isStandard(raw.body, raw.data.access === "paid")) return freeform(raw, index);
  const visuals = (raw.data.visuals ?? {}) as Record<string, Visual | Visual[]>;
  // A story can carry one visual or a list of them.
  const visualsFor = (key: string): Visual[] => {
    const entry = visuals[key];
    const list = entry ? (Array.isArray(entry) ? entry : [entry]) : [];
    return list.map((visual) => (visual.type === "price" ? withPrices(visual) : visual));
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


  const curated = raw.data.coverStats as Issue["coverStats"] | undefined;
  const coverStats =
    curated ??
    quickStats
      .filter((stat) => stat.value)
      .slice(0, 3)
      .map((stat) => ({ value: stat.value!, label: stat.label }));

  return {
    ...summarize(raw, index),
    ...paywallOf(raw),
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
