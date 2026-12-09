import type { ReactNode } from "react";
import type { Issue } from "@/lib/newsletter";
import { IssueVisual } from "./IssueVisual";

const pad = (n: number) => String(n).padStart(2, "0");

interface IssueSectionsProps {
  issue: Issue;
  /** Leave out stories numbered below this (the paid part of an issue starts after its free stories). */
  fromStory?: number;
  /** Rendered between the stories and the deep dive: where a paid issue's paywall sits. */
  afterStories?: ReactNode;
}

/**
 * The stories, deep dive and week in numbers of an issue. Kept free of Next.js
 * links and hooks so scripts/paywall can render the paid part of an issue to
 * plain HTML with the same markup the site uses.
 */
export function IssueSections({ issue: full, fromStory = 1, afterStories }: IssueSectionsProps) {
  const issue = { ...full, stories: full.stories.filter((story) => story.number >= fromStory) };
  return (
    <>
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

      {afterStories}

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

    </>
  );
}
