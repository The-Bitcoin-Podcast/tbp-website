import type { Metadata } from "next";
import Link from "next/link";
import { getIssueSummaries, NEWSLETTER_NAME } from "@/lib/newsletter";
import { CoverChain, formatIssueDate } from "@/components/newsletter/NewsletterIssue";
import { ContentListPage } from "@/components/shared/ContentListPage";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { SponsorSlot } from "@/components/sponsors/SponsorSlot";
import { LockIcon } from "@/components/newsletter/Paywall";
import { PAID_PRICE_LABEL } from "@/lib/subscription";

export const metadata: Metadata = {
  title: "News",
  description: "Latest news from The Bitcoin Podcast Network",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function NewsPage() {
  const issues = getIssueSummaries();

  // No newsletter issues yet: keep the plain list.
  if (issues.length === 0) {
    return (
      <ContentListPage
        section="news"
        title="News"
        description="Latest updates from the Bitcoin Podcast Network"
        sponsor={<SponsorSlot slot="newsletter" className="mb-10" />}
        afterHeader={<NewsletterSignup />}
      />
    );
  }

  const [latest, ...rest] = issues;

  return (
    <div className="nl-archive">
      {/* Latest issue as the cover */}
      <header className="nl-cover">
        <div className="mx-auto max-w-[1160px] px-6 pt-8 sm:px-8 sm:pt-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="nl-wordmark">
              {NEWSLETTER_NAME}
              <span className="nl-wordmark-dot" aria-hidden />
            </p>
            <p className="nl-label nl-label-dim">
              The weekly crypto briefing <span aria-hidden>/</span> {issues.length} issues
            </p>
          </div>

          <Link href={`/news/${latest.slug}`} className="group mt-14 block sm:mt-20">
            <p className="nl-label nl-label-hot">
              Latest <span aria-hidden>/</span> Issue No. {pad(latest.number)}{" "}
              <span aria-hidden>/</span> {formatIssueDate(latest.date)}
              {latest.paid && (
                <span className="nl-paid-tag ml-3">
                  <LockIcon className="h-3 w-3" /> Paid
                </span>
              )}
            </p>
            <h1 className="nl-headline mt-5">{latest.headline}</h1>
            <span className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 text-base font-semibold text-foreground transition-colors group-hover:bg-brand-hover">
              {latest.paid ? "Read the free preview" : "Read the issue"}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </Link>
        </div>
        <CoverChain seed={latest.number} />
      </header>

      <div className="mx-auto max-w-[1160px] px-6 py-14 sm:px-8 sm:py-20">
        <SponsorSlot slot="newsletter" className="mb-10" />
        <div className="mb-16">
          <NewsletterSignup />
          <p className="mt-4 text-center text-sm text-muted">
            Want every story, the deep dive and the numbers?{" "}
            <Link href="/news/subscribe" className="font-semibold text-accent hover:text-accent-hover">
              Go paid for {PAID_PRICE_LABEL}
            </Link>
          </p>
        </div>

        <p className="nl-label nl-label-accent">The archive</p>
        <h2 className="nl-section-title mt-4">Every issue, newest first</h2>

        <div
          className="mt-10 grid gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}
        >
          {rest.map((issue) => (
            <Link key={issue.slug} href={`/news/${issue.slug}`} className="nl-issue-card">
              <div className="flex items-start justify-between gap-4">
                <span className="nl-issue-no">{pad(issue.number)}</span>
                <span className="nl-label text-right">{formatIssueDate(issue.date)}</span>
              </div>
              <h3 className="mt-6">{issue.headline}</h3>
              <p className="nl-label mt-auto flex items-center gap-2 pt-6">
                <span>
                  {issue.edition} <span aria-hidden>/</span> {issue.readMinutes} min
                </span>
                {issue.paid && (
                  <span className="ml-auto inline-flex items-center gap-1 text-accent">
                    <LockIcon className="h-3 w-3" /> Paid
                  </span>
                )}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
