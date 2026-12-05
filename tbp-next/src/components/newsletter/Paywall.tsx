import Link from "next/link";
import { checkoutUrl, PAID_OPEN, PAID_PRICE_LABEL, PAID_PRICE_USD } from "@/lib/subscription";
import { PaidUnlock } from "./PaidUnlock";

export function LockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      <path strokeLinecap="round" d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

interface SubscribeButtonProps {
  label?: string;
  /** Where the reader lands, signed in, after paying. */
  returnPath?: string;
}

/** Starts a Stripe checkout, or shows a disabled button until the paywall server is set. */
export function SubscribeButton({ label = `Subscribe for ${PAID_PRICE_LABEL}`, returnPath = "/news" }: SubscribeButtonProps) {
  if (!PAID_OPEN) {
    return (
      <span
        aria-disabled
        className="inline-flex cursor-not-allowed items-center rounded-full bg-brand px-7 py-4 text-base font-semibold text-foreground opacity-60"
      >
        Paid subscriptions open soon
      </span>
    );
  }
  return (
    <a
      href={checkoutUrl(returnPath)}
      className="inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 text-base font-semibold text-foreground transition-colors hover:bg-brand-hover"
    >
      {label}
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l7.5 7.5M21 12H3" />
      </svg>
    </a>
  );
}

interface PaywallProps {
  slug: string;
  /** Titles of the stories held back for paying readers. */
  locked: string[];
  /** Number of the first locked story, so the list continues the issue's numbering. */
  startAt: number;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Closes the free preview of a paid issue: what is held back, the price, and
 * the way in. A signed-in paying reader never sees it for long: PaidUnlock
 * swaps it for the rest of the issue.
 */
export function Paywall({ slug, locked, startAt }: PaywallProps) {
  const here = `/news/${slug}`;

  return (
    <PaidUnlock slug={slug}>
      <section aria-labelledby="paywall-heading" className="nl-paywall">
        <div className="mx-auto max-w-[760px] px-6 py-14 sm:px-8 sm:py-20">
          <p className="nl-label nl-label-hot inline-flex items-center gap-2">
            <LockIcon className="h-3.5 w-3.5" /> For paid subscribers
          </p>
          <h2 id="paywall-heading" className="nl-deep-title mt-5">
            The rest of this issue is for paid readers
          </h2>

          {locked.length > 0 && (
            <ol className="nl-paywall-list mt-10">
              {locked.map((title, i) => (
                <li key={title}>
                  <span className="nl-number">{/^deep dive/i.test(title) ? "DD" : pad(startAt + i)}</span>
                  <span>{title}</span>
                  <LockIcon />
                </li>
              ))}
            </ol>
          )}

          <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="nl-paywall-price">
              <span className="nl-number">${PAID_PRICE_USD}</span>
              <span className="nl-label nl-label-dim">a month</span>
            </p>
            <div className="flex flex-col items-start gap-4 sm:items-end">
              <SubscribeButton returnPath={here} />
              {PAID_OPEN && (
                <Link
                  href={`/news/account?return=${encodeURIComponent(here)}`}
                  className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  Already subscribed? Sign in
                </Link>
              )}
            </div>
          </div>

          <p className="mt-10 text-sm leading-relaxed text-[var(--nl-dim)]">
            Cancel any time. The brief and the first story of every issue stay free.{" "}
            <Link href="/news/subscribe" className="font-semibold text-background underline underline-offset-4">
              See what paid includes
            </Link>
          </p>
        </div>
      </section>
    </PaidUnlock>
  );
}
