/**
 * The paid tier of the Fergulati Finds newsletter.
 *
 * The site is static and its repo is public, so it can never hold a paid issue
 * in full: anything committed here can be read on GitHub. Payments, accounts
 * and the full paid issues live with the newsletter service. The site shows
 * each paid issue's free preview and sends readers to that service to pay.
 *
 * The links below are public by nature (anyone can visit a checkout page).
 * Paste them between the quotes once the newsletter service is set up, or set
 * the NEXT_PUBLIC_ variable of the same purpose at build time.
 */

/** Monthly price in US dollars. */
export const PAID_PRICE_USD = 4;

export const PAID_PRICE_LABEL = `$${PAID_PRICE_USD} a month`;

/** Where a reader starts a paid subscription (the service's checkout or upgrade page). */
export const CHECKOUT_URL = process.env.NEXT_PUBLIC_NEWSLETTER_CHECKOUT_URL || "";
// e.g. Ghost: https://news.example.com/#/portal/signup  Substack: https://example.substack.com/subscribe

/** Where a paying reader signs in to read paid issues on the service. */
export const MEMBER_URL = process.env.NEXT_PUBLIC_NEWSLETTER_MEMBER_URL || "";

/** True once a checkout link is set; until then paid buttons show "opening soon". */
export const PAID_OPEN = CHECKOUT_URL.length > 0;

/** What a paid subscription includes, in the order it is pitched. */
export const PAID_BENEFITS = [
  "Every weekly issue in full, the day it comes out",
  "The deep dive: one story taken apart with charts each week",
  "The week in numbers, with the figures behind the headlines",
  "Support for independent Bitcoin coverage, with no paywall on the back catalogue",
];

/** What stays free for everyone. */
export const FREE_BENEFITS = [
  "The brief and the first story of every issue",
  "Every past issue in the archive",
  "One email a week, unsubscribe any time",
];
