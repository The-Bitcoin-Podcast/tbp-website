import type { Metadata } from "next";
import Link from "next/link";
import { getIssueSummaries, NEWSLETTER_NAME } from "@/lib/newsletter";
import { FREE_BENEFITS, PAID_BENEFITS, PAID_PRICE_LABEL, PAID_PRICE_USD } from "@/lib/subscription";
import { CoverChain } from "@/components/newsletter/NewsletterIssue";
import { SubscribeButton } from "@/components/newsletter/Paywall";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";

export const metadata: Metadata = {
  title: `Subscribe to ${NEWSLETTER_NAME}`,
  description: `Every weekly issue of ${NEWSLETTER_NAME} in full, with the deep dive and the week in numbers, for ${PAID_PRICE_LABEL}.`,
};

const QUESTIONS = [
  {
    q: "What do I get for free?",
    a: "Every issue opens with the brief and its first story, free for everyone, plus the whole archive of past issues. Paid subscribers get the rest of each new issue: the remaining stories, the deep dive and the week in numbers.",
  },
  {
    q: "How do I read a paid issue?",
    a: "Open any issue on this site. Once you are signed in, the whole issue is there. We email you when a new one is out, and the link in that email signs you in. On a new device, sign in with your email from the account page.",
  },
  {
    q: "Can I cancel?",
    a: "Any time, from the account page. You keep full issues until the end of the month you already paid for.",
  },
  {
    q: "Is this investment advice?",
    a: "No. It is reporting and analysis for information only. Do your own research before you buy or sell anything.",
  },
];

export default function SubscribePage() {
  const issues = getIssueSummaries();

  return (
    <div className="nl-archive">
      <header className="nl-cover">
        <div className="mx-auto max-w-[1160px] px-6 pt-8 sm:px-8 sm:pt-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <Link href="/news" className="nl-wordmark">
              {NEWSLETTER_NAME}
              <span className="nl-wordmark-dot" aria-hidden />
            </Link>
            <p className="nl-label nl-label-dim">
              The weekly crypto briefing <span aria-hidden>/</span> {issues.length} issues
            </p>
          </div>
          <div className="mt-14 sm:mt-20">
            <p className="nl-label nl-label-hot">Subscribe</p>
            <h1 className="nl-headline mt-5">The whole crypto week, in one email</h1>
            <p className="mt-8 max-w-[38rem] text-lg leading-relaxed text-[var(--nl-dim)]">
              Bitcoin, markets, regulation and DeFi, every week. The first story is free. The full
              issue, with the deep dive and the numbers behind it, is {PAID_PRICE_LABEL}.
            </p>
            <div className="mt-10">
              <SubscribeButton returnPath="/news" />
            </div>
          </div>
        </div>
        <CoverChain seed={issues.length + 7} />
      </header>

      <div className="mx-auto max-w-[1160px] px-6 py-14 sm:px-8 sm:py-20">
        <p className="nl-label nl-label-accent">Plans</p>
        <h2 className="nl-section-title mt-4">Pick how much of the week you want</h2>

        <div className="nl-plans mt-10">
          <section aria-labelledby="plan-free" className="nl-plan">
            <h3 id="plan-free" className="nl-label">Free</h3>
            <p className="mt-5 flex items-baseline gap-3">
              <span className="nl-number">$0</span>
            </p>
            <ul>
              {FREE_BENEFITS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-sm text-muted">Sign up with the form below.</p>
          </section>

          <section aria-labelledby="plan-paid" className="nl-plan nl-plan-paid">
            <h3 id="plan-paid" className="nl-label nl-label-hot">Paid</h3>
            <p className="mt-5 flex items-baseline gap-3">
              <span className="nl-number">${PAID_PRICE_USD}</span>
              <span className="nl-label nl-label-dim">a month</span>
            </p>
            <ul>
              {PAID_BENEFITS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <SubscribeButton label="Go paid" />
            </div>
          </section>
        </div>

        <div className="mx-auto mt-20 max-w-[760px]">
          <p className="nl-label nl-label-accent">Questions</p>
          <dl className="mt-6 border-t-2 border-foreground">
            {QUESTIONS.map(({ q, a }) => (
              <div key={q} className="border-b border-border py-6">
                <dt className="text-lg font-semibold">{q}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto mt-20 max-w-[760px]">
          <NewsletterSignup />
        </div>
      </div>
    </div>
  );
}
