// One-time Stripe setup for the $4 a month plan. Safe to run again: it reuses
// what it already made.
//
//   STRIPE_SECRET_KEY=sk_test_... API_URL=https://tbp-paywall.you.workers.dev node scripts/setup-stripe.mjs
//
// Use a test key (sk_test_) first, then a live key (sk_live_) at launch.
// It prints the price id for wrangler.toml and the webhook secret for
// `npx wrangler secret put STRIPE_WEBHOOK_SECRET`. Nothing is saved to disk.

import { formEncode } from "../src/stripe.js";

const KEY = process.env.STRIPE_SECRET_KEY;
const API_URL = (process.env.API_URL || "").replace(/\/+$/, "");
const LOOKUP = "fergulati_finds_monthly";

if (!KEY || !API_URL) {
  console.error("Set STRIPE_SECRET_KEY and API_URL (the Worker's address) first.");
  process.exit(1);
}

async function stripe(method, path, data) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: data ? formEncode(data) : undefined,
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body?.error?.message || res.status);
  return body;
}

const existing = await stripe("GET", `prices?lookup_keys[]=${LOOKUP}&active=true`);
let price = existing.data[0];
if (!price) {
  price = await stripe("POST", "prices", {
    currency: "usd",
    unit_amount: 400,
    recurring: { interval: "month" },
    lookup_key: LOOKUP,
    product_data: { name: "Fergulati Finds, paid" },
  });
  console.log("Made the $4 a month price.");
}
if (price.unit_amount !== 400 || price.recurring?.interval !== "month") {
  throw new Error(`Price ${price.id} is not $4 a month; check it in the Stripe dashboard.`);
}

const hooks = await stripe("GET", "webhook_endpoints?limit=100");
const url = `${API_URL}/stripe/webhook`;
let hook = hooks.data.find((h) => h.url === url);
if (!hook) {
  hook = await stripe("POST", "webhook_endpoints", {
    url,
    enabled_events: [
      "checkout.session.completed",
      "customer.subscription.created",
      "customer.subscription.updated",
      "customer.subscription.deleted",
    ],
  });
  console.log(`\nWebhook secret (shown once): ${hook.secret}`);
  console.log("Save it now: npx wrangler secret put STRIPE_WEBHOOK_SECRET");
} else {
  console.log(`\nThe webhook ${url} already exists. Its secret is under Developers > Webhooks in Stripe.`);
}

console.log(`\nSTRIPE_PRICE_ID = "${price.id}"  (paste into wrangler.toml)`);
console.log(`Mode: ${KEY.startsWith("sk_live_") ? "LIVE" : "test"}`);
