// Stripe over plain HTTPS: no SDK, so the Worker stays tiny.

import { hmacHex, safeEqual } from "./util.js";

/** Flattens {a: {b: 1}, c: [x]} into a[b]=1&c[0]=x, the form Stripe expects. */
export function formEncode(data, prefix = "", out = new URLSearchParams()) {
  for (const [key, value] of Object.entries(data)) {
    if (value === undefined || value === null) continue;
    const name = prefix ? `${prefix}[${key}]` : key;
    if (typeof value === "object") formEncode(value, name, out);
    else out.append(name, String(value));
  }
  return out;
}

export async function stripe(env, method, path, data) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      ...(data ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: data ? formEncode(data) : undefined,
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`Stripe ${method} ${path}: ${body?.error?.message || res.status}`);
  return body;
}

/**
 * Checks the Stripe-Signature header of a webhook. Rejects anything not
 * signed with our endpoint secret, or older than five minutes (replays).
 */
export async function verifyWebhook(secret, payload, header, now = Date.now()) {
  const parts = Object.fromEntries(
    String(header || "")
      .split(",")
      .map((kv) => kv.split("=").map((s) => s.trim()))
      .filter((kv) => kv.length === 2)
  );
  const signatures = String(header || "")
    .split(",")
    .filter((kv) => kv.trim().startsWith("v1="))
    .map((kv) => kv.trim().slice(3));
  const t = Number(parts.t);
  if (!t || signatures.length === 0) return false;
  if (Math.abs(now / 1000 - t) > 300) return false;
  const expected = await hmacHex(secret, `${t}.${payload}`);
  return signatures.some((sig) => safeEqual(sig, expected));
}

/** Newer Stripe API versions keep the period end on the subscription item. */
export function periodEnd(subscription) {
  return subscription.current_period_end ?? subscription.items?.data?.[0]?.current_period_end;
}

export const ACTIVE = new Set(["active", "trialing"]);
