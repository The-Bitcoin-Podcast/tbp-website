import Link from "next/link";
import type { ReactNode } from "react";
import type { Issue } from "@/lib/newsletter";
import { NEWSLETTER_NAME } from "@/lib/newsletter";
import { IssueVisual } from "./IssueVisual";
import { LockIcon, Paywall } from "./Paywall";

export function formatIssueDate(date?: string): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const pad = (n: number) => String(n).padStart(2, "0");

/** The orange block chain that runs along the bottom of every cover. */
export function CoverChain({ seed }: { seed: number }) {
  // Deterministic "random" heights, so each issue gets its own skyline.
  const bars = Array.from({ length: 48 }, (_, i) => {
    const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
    return 18 + (x - Math.floor(x)) * 82;
  });
  return (
    <div className="nl-chain" aria-hidden>
      {bars.map((height, i) => (
        <span key={i} style={{ height: `${height}%` }} />
      ))}
    </div>
  );
}

interface NewsletterIssueProps {
  issue: Issue;
  sponsor?: ReactNode;
  footer?: ReactNode;
}

export function NewsletterIssue({ issue, sponsor, footer }: NewsletterIssueProps) {
  const date = formatIssueDate(issue.date);
  const lastFree = issue.stories.at(-1)?.number ?? 0;
  // Locked titles other than the deep dive are stories, numbered after the free ones.
  const lockedStories = issue.paid ? issue.locked.filter((t) => !/^deep dive/i.test(t)).length : 0;
  const lockedDeepDive = issue.paid && issue.locked.some((t) => /^deep dive/i.test(t));

  return (
    <article className="nl">
      {/* ─── Cover ─── */}
      <header className="nl-cover">
        <div className="mx-auto max-w-[1160px] px-6 pb-0 pt-8 sm:px-8 sm:pt-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <Link href="/news" className="nl-wordmark">
              {NEWSLETTER_NAME}
              <span className="nl-wordmark-dot" aria-hidden />
            </Link>
            <p className="nl-label nl-label-dim">
              Issue No. {pad(issue.number)} <span aria-hidden>/</span> {date}
            </p>
          </div>

          <div className="mt-14 sm:mt-20">
            <p className="nl-label nl-label-hot">
              {issue.kicker || issue.edition}
              {issue.paid && (
                <span className="nl-paid-tag ml-3">
                  <LockIcon className="h-3 w-3" /> Paid
                </span>
              )}
            </p>
            <h1 className="nl-headline mt-5">{issue.headline}</h1>
          </div>

          {issue.coverStats.length > 0 && (
            <dl className="nl-cover-stats mt-12 sm:mt-16">
              {issue.coverStats.map((stat) => (
                <div key={stat.label}>
                  <dd className="nl-number">{stat.value}</dd>
                  <dt className="nl-label nl-label-dim mt-2">{stat.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <p className="nl-label nl-label-dim mt-12">
            {issue.readMinutes} minute read
            {issue.stories.length > 0 && (
              <>
                {" "}
                <span aria-hidden>/</span> {issue.stories.length + lockedStories} stories
                {issue.deepDive || lockedDeepDive ? " + deep dive" : ""}
              </>
            )}
          </p>
        </div>
        <CoverChain seed={issue.number} />
      </header>

      {/* ─── Issues outside the numbered format: one styled article ─── */}
      {issue.bodyHtml && (
        <div className="mx-auto max-w-[760px] px-6 pt-14 sm:px-8 sm:pt-20">
          {sponsor}
          {issue.sections && issue.sections.length > 0 && (
            <nav aria-labelledby="contents-heading" className="mb-12">
              <h2 id="contents-heading" className="nl-label nl-label-accent">
                In this issue
              </h2>
              <ol className="nl-contents mt-5">
                {issue.sections.map((section, i) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span className="nl-number">{pad(i + 1)}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div
            className="prose prose-lg nl-prose nl-free max-w-none"
            dangerouslySetInnerHTML={{ __html: issue.bodyHtml }}
          />
        </div>
      )}

      {/* ─── The brief + contents ─── */}
      {!issue.bodyHtml && (
      <div className="mx-auto grid max-w-[1160px] gap-12 px-6 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <section aria-labelledby="brief-heading">
          <h2 id="brief-heading" className="nl-label nl-label-accent">
            The brief
          </h2>
          <div
            className="nl-lede mt-5"
            dangerouslySetInnerHTML={{ __html: issue.introHtml }}
          />
        </section>

        <nav aria-labelledby="contents-heading" className="lg:pt-1">
          <h2 id="contents-heading" className="nl-label nl-label-accent">
            In this issue
          </h2>
          <ol className="nl-contents mt-5">
            {issue.stories.map((story) => (
              <li key={story.id}>
                <a href={`#${story.id}`}>
                  <span className="nl-number">{pad(story.number)}</span>
                  <span>{story.title}</span>
                </a>
              </li>
            ))}
            {issue.paid &&
              issue.locked.map((title, i) => (
                <li key={title}>
                  <a href="#paywall-heading" className="nl-contents-locked">
                    <span className="nl-number">
                      {/^deep dive/i.test(title) ? "DD" : pad(lastFree + 1 + i)}
                    </span>
                    <span>{title}</span>
                    <LockIcon className="ml-auto h-4 w-4 shrink-0" />
                  </a>
                </li>
              ))}
            {issue.deepDive && (
              <li>
                <a href="#deep-dive">
                  <span className="nl-number nl-hot">DD</span>
                  <span>{issue.deepDive.title}</span>
                </a>
              </li>
            )}
          </ol>
        </nav>
      </div>
      )}

      {!issue.bodyHtml && sponsor && <div className="mx-auto max-w-[760px] px-6 sm:px-8">{sponsor}</div>}

      {/* ─── Stories ─── */}
      <div className="mx-auto max-w-[760px] px-6 sm:px-8">
        {issue.stories.map((story) => (
          <section key={story.id} id={story.id} className="nl-story">
            <p className="nl-numeral" aria-hidden>
              {pad(story.number)}
            </p>
            <h2 className="nl-story-title">{story.title}</h2>
            {story.visuals.map((visual, i) => (
              <IssueVisual key={i} visual={visual} />
            ))}
            <div
              className="prose prose-lg nl-prose max-w-none"
              dangerouslySetInnerHTML={{ __html: story.html }}
            />
          </section>
        ))}
      </div>

      {/* ─── Paid issues end their preview here ─── */}
      {issue.paid && (
        <div className={issue.bodyHtml ? "mt-14" : ""}>
          <Paywall locked={issue.locked} fullIssueUrl={issue.fullIssueUrl} startAt={lastFree + 1} />
        </div>
      )}

      {/* ─── Deep dive ─── */}
      {issue.deepDive && (
        <section id="deep-dive" className="nl-deep mt-20 scroll-mt-16">
          <div className="nl-deep-head">
            <div className="mx-auto max-w-[760px] px-6 py-14 sm:px-8 sm:py-20">
              <p className="nl-label nl-label-hot">Deep dive</p>
              <h2 className="nl-deep-title mt-5">{issue.deepDive.title}</h2>
              {issue.deepDive.visuals.slice(0, 1).map((visual, i) => (
                <IssueVisual key={i} visual={visual} dark />
              ))}
            </div>
          </div>
          <div className="mx-auto max-w-[760px] px-6 py-14 sm:px-8">
            {issue.deepDive.visuals.slice(1).map((visual, i) => (
              <IssueVisual key={i} visual={visual} />
            ))}
            <div
              className="prose prose-lg nl-prose nl-prose-deep max-w-none"
              dangerouslySetInnerHTML={{ __html: issue.deepDive.html }}
            />
          </div>
        </section>
      )}

      {/* ─── The week in numbers ─── */}
      {issue.quickStats.length > 0 && (
        <section aria-labelledby="numbers-heading" className="nl-numbers">
          <div className="mx-auto max-w-[1160px] px-6 py-16 sm:px-8 sm:py-20">
            <p className="nl-label nl-label-accent">Quick stats</p>
            <h2 id="numbers-heading" className="nl-section-title mt-4">
              The week in numbers
            </h2>
            <dl className="nl-tiles mt-10">
              {issue.quickStats.map((stat) => (
                <div key={stat.label} className="nl-tile">
                  <dt className="nl-label">{stat.label}</dt>
                  {stat.value && <dd className="nl-number mt-4">{stat.value}</dd>}
                  <dd className="mt-3 text-sm leading-relaxed text-muted">{stat.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* ─── Sources, disclaimer, signup ─── */}
      <div className="mx-auto max-w-[760px] px-6 py-14 sm:px-8">
        {issue.sourcesHtml && (
          <details className="nl-sources">
            <summary>Sources consulted this week</summary>
            <div dangerouslySetInnerHTML={{ __html: issue.sourcesHtml }} />
          </details>
        )}
        {issue.disclaimerHtml && (
          <div
            className="nl-disclaimer mt-8"
            dangerouslySetInnerHTML={{ __html: issue.disclaimerHtml }}
          />
        )}

        {footer && <div className="mt-14">{footer}</div>}

        <div className="mt-14 border-t border-border pt-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            All issues
          </Link>
        </div>
      </div>
    </article>
  );
}
