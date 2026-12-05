/**
 * The paid tier of the Fergulati Finds newsletter: $4 a month through Stripe.
 *
 * The site is static and its repo is public, so it never holds a paid issue in
 * full. A small server (the Cloudflare Worker in /paywall at the repo root)
 * takes payments through Stripe, signs readers in by emailed link, and hands
 * the paid part of an issue only to a signed-in paying reader.
 *
 * Set NEXT_PUBLIC_PAYWALL_API to that server's address at build time, e.g.
 * https://tbp-paywall.<account>.workers.dev. Until it is set, paid buttons read
 * "Paid subscriptions open soon".
 */

/** Monthly price in US dollars. The real charge is the Stripe price the server uses. */
export const PAID_PRICE_USD = 4;

export const PAID_PRICE_LABEL = `$${PAID_PRICE_USD} a month`;

/** The paywall server, without a trailing slash. */
export const PAYWALL_API = (process.env.NEXT_PUBLIC_PAYWALL_API || "").replace(/\/+$/, "");

/** True once the paywall server is set; until then paid buttons show "opening soon". */
export const PAID_OPEN = PAYWALL_API.length > 0;

/** Starts a Stripe checkout; after paying, the reader comes back to `returnPath`, signed in. */
export function checkoutUrl(returnPath = "/news"): string {
  return `${PAYWALL_API}/checkout?return=${encodeURIComponent(returnPath)}`;
}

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
