// Publishes one paid issue of Fergulati Finds from its full text.
//
//   npm run paywall:publish -- "/path/to/full-issue.md"             write preview, upload paid part
//   npm run paywall:publish -- "/path/to/full-issue.md" --announce  ...and email paying readers
//   npm run paywall:publish -- "/path/to/full-issue.md" --dry-run   write preview + a temp copy of the paid part only
//
// Keep the full file OUTSIDE this repo (the repo is public). The script:
//   1. writes the free preview to content/news/<slug>.md (brief + first story,
//      `access: paid`, the locked titles), which you then commit as usual;
//   2. renders the rest (stories 2+, deep dive, week in numbers) with the same
//      components the site uses, and uploads it to the paywall server.
//
// Needs PAYWALL_API (the Worker address, e.g. https://tbp-paywall.<account>.workers.dev) and
// PAYWALL_ADMIN_TOKEN in the environment, except with --dry-run.

import fs from "fs";
import os from "os";
import path from "path";
import matter from "gray-matter";
import { renderToStaticMarkup } from "react-dom/server";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const dryRun = args.includes("--dry-run");
const announce = args.includes("--announce");
if (!file || !fs.existsSync(file)) {
  console.error('Usage: npm run paywall:publish -- "/path/to/full-issue.md" [--announce | --dry-run]');
  process.exit(1);
}

const contentDir = process.env.CONTENT_DIR || path.resolve(process.cwd(), "../content");
process.env.CONTENT_DIR = contentDir;

const API = (process.env.PAYWALL_API || "").replace(/\/+$/, "");
const TOKEN = process.env.PAYWALL_ADMIN_TOKEN || "";
if (!dryRun && (!API || !TOKEN)) {
  console.error("Set PAYWALL_API and PAYWALL_ADMIN_TOKEN, or use --dry-run.");
  process.exit(1);
}

const { data, content } = matter(fs.readFileSync(file, "utf8"));
const slug = String(data.slug || path.basename(file, ".md"));
if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Slug "${slug}" must be lowercase letters, numbers and dashes`);

// ── 1. The free preview ──
const parts = content.split(/^(?=##\s)/m);
const stories = parts.slice(1).filter((p) => /^##\s+\d+\.\s/.test(p));
if (stories.length < 2) throw new Error("A paid issue needs numbered stories (## 1. Title, ## 2. Title, ...)");
const titleOf = (part: string) => part.slice(0, part.indexOf("\n")).replace(/^##\s+/, "").replace(/\\\$/g, "$").trim();
const deepDive = parts.find((p) => /^##\s+deep dive/i.test(p));
const locked = [
  ...stories.slice(1).map((p) => titleOf(p).replace(/^\d+\.\s*/, "")),
  ...(deepDive ? [`Deep dive: ${titleOf(deepDive).replace(/^deep dive\s*[:—–-]?\s*/i, "")}`] : []),
];

// Charts for paid stories hold paid figures, so only the first story's stay public.
const visuals = (data.visuals ?? {}) as Record<string, unknown>;
const freeVisuals = Object.fromEntries(Object.entries(visuals).filter(([key]) => key === "1"));
const front: Record<string, unknown> = { ...data };
delete front.slug;
delete front.visuals;
const preview = matter.stringify(
  // The first story ends before any trailing rule, sources or disclaimer.
  `${parts[0].trimEnd()}\n\n${stories[0].split(/^---\s*$/m)[0].trimEnd()}\n`,
  {
    ...front,
    ...(Object.keys(freeVisuals).length ? { visuals: freeVisuals } : {}),
    access: "paid",
    readMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 230)),
    locked,
  }
);
const previewPath = path.join(contentDir, "news", `${slug}.md`);
fs.writeFileSync(previewPath, preview);
console.log(`Preview written: ${path.relative(process.cwd(), previewPath)} (commit this file)`);

// ── 2. The paid part, rendered with the site's own components ──
async function main() {
const { getFullPaidIssue } = await import("../../src/lib/newsletter");
const { IssueSections } = await import("../../src/components/newsletter/IssueSections");
const issue = await getFullPaidIssue(file!, slug);
const html = renderToStaticMarkup(<IssueSections issue={issue} fromStory={2} />);

if (dryRun) {
  const out = path.join(os.tmpdir(), `paid-${slug}.html`);
  fs.writeFileSync(out, html);
  console.log(`Dry run: paid part written to ${out}, nothing uploaded.`);
  return;
}

const admin = (method: string, route: string, body?: unknown) =>
  fetch(`${API}${route}`, {
    method,
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  }).then(async (res) => {
    if (!res.ok) throw new Error(`${method} ${route}: ${res.status} ${await res.text()}`);
    return res.json();
  });

await admin("PUT", `/admin/issues/${slug}`, { html, title: String(data.title || ""), headline: issue.headline });
console.log(`Paid part uploaded for ${slug}.`);
if (announce) {
  const { sent } = await admin("POST", `/admin/announce/${slug}`);
  console.log(`Emailed ${sent} paying readers.`);
} else {
  console.log("Readers were not emailed. Add --announce once the preview is live on the site.");
}
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
