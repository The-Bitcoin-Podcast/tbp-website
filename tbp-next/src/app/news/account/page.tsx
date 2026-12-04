import type { Metadata } from "next";
import Link from "next/link";
import { NEWSLETTER_NAME } from "@/lib/newsletter";
import { PAID_PRICE_LABEL } from "@/lib/subscription";
import { AccountPanel } from "@/components/newsletter/AccountPanel";

export const metadata: Metadata = {
  title: `Your ${NEWSLETTER_NAME} subscription`,
  description: `Sign in to read paid issues of ${NEWSLETTER_NAME}, or manage your subscription.`,
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 sm:px-8 sm:py-24">
      <Link href="/news" className="nl-label nl-label-accent">
        {NEWSLETTER_NAME}
      </Link>
      <h1 className="nl-section-title mt-4">Your subscription</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Paid subscribers sign in with the email they paid with. We send a link, and the link signs
        you in on this device. No password to remember.
      </p>
      <AccountPanel />
      <p className="mt-12 text-sm text-muted">
        Not subscribed yet?{" "}
        <Link href="/news/subscribe" className="font-semibold text-accent hover:text-accent-hover">
          See the paid plan, {PAID_PRICE_LABEL}
        </Link>
      </p>
    </div>
  );
}
