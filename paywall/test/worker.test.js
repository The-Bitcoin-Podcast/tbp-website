// End-to-end tests of the paywall Worker with Stripe and Resend faked.
// Run: npm test (in /paywall). Needs Node 22+, no install.

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { hmacHex, safeReturn } from "../src/util.js";

class MemoryKV {
  constructor() {
    this.map = new Map();
  }
  async get(key, type) {
    const hit = this.map.get(key);
    if (!hit) return null;
    return type === "json" ? JSON.parse(hit.value) : hit.value;
  }
  async put(key, value, options = {}) {
    this.map.set(key, { value, metadata: options.metadata });
  }
  async delete(key) {
    this.map.delete(key);
  }
  async list({ prefix }) {
    const keys = [...this.map.entries()]
      .filter(([key]) => key.startsWith(prefix))
      .map(([name, { metadata }]) => ({ name, metadata }));
    return { keys, list_complete: true };
  }
}

const NOW = Math.floor(Date.now() / 1000);
let env;
let calls;
let stripeState;

function fakeFetch(url, init = {}) {
  const u = new URL(url);
  const body = init.body instanceof URLSearchParams ? Object.fromEntries(init.body) : init.body ? JSON.parse(init.body) : null;
  calls.push({ host: u.host, path: u.pathname, method: init.method || "GET", body, auth: init.headers?.Authorization });
  const reply = (data) => Promise.resolve(new Response(JSON.stringify(data), { status: 200 }));
  if (u.host === "api.stripe.com") {
    if (u.pathname === "/v1/checkout/sessions" && init.method === "POST") {
      return reply({ id: "cs_test_1", url: "https://checkout.stripe.com/c/pay/cs_test_1" });
    }
    if (u.pathname === "/v1/checkout/sessions/cs_test_1") return reply(stripeState.session);
    if (u.pathname.startsWith("/v1/subscriptions/")) return reply(stripeState.subscription);
    if (u.pathname.startsWith("/v1/customers/")) return reply({ id: "cus_1", email: "reader@example.com" });
    if (u.pathname === "/v1/billing_portal/sessions") return reply({ url: "https://billing.stripe.com/p/session/1" });
  }
  if (u.host === "api.resend.com") return reply({ id: "email_1" });
  return Promise.resolve(new Response("{}", { status: 404 }));
}

beforeEach(() => {
  calls = [];
  globalThis.fetch = fakeFetch;
  env = {
    PAYWALL: new MemoryKV(),
    STRIPE_SECRET_KEY: "sk_test_x",
    STRIPE_WEBHOOK_SECRET: "whsec_x",
    STRIPE_PRICE_ID: "price_4usd",
    RESEND_API_KEY: "re_x",
    SESSION_SECRET: "session-secret-for-tests",
    ADMIN_TOKEN: "admin-token",
    SITE_URL: "https://thebitcoinpodcast.com",
    API_URL: "https://members.thebitcoinpodcast.com",
    EMAIL_FROM: "Fergulati Finds <news@thebitcoinpodcast.com>",
  };
  const subscription = { id: "sub_1", customer: "cus_1", status: "active", items: { data: [{ current_period_end: NOW + 30 * 86400 }] } };
  stripeState = {
    subscription,
    session: { id: "cs_test_1", status: "complete", customer_details: { email: "Reader@Example.com" }, subscription },
  };
});

const call = (path, init = {}) => worker.fetch(new Request(`https://members.thebitcoinpodcast.com${path}`, init), env);
const cookieOf = (res) => res.headers.get("Set-Cookie").split(";")[0];

async function subscribe() {
  const res = await call("/checkout/done?session_id=cs_test_1&return=%2Fnews%2Fissue-a");
  assert.equal(res.status, 303);
  assert.match(res.headers.get("Location"), /^https:\/\/thebitcoinpodcast\.com\/news\/issue-a#tbp_session=[\w-]+\.\d+\.[0-9a-f]{64}$/);
  return cookieOf(res);
}

async function uploadIssue() {
  const res = await call("/admin/issues/issue-a", {
    method: "PUT",
    headers: { Authorization: "Bearer admin-token" },
    body: JSON.stringify({ html: "<section>paid part</section>", headline: "Big week" }),
  });
  assert.equal(res.status, 200);
}

test("checkout sends the reader to Stripe for the $4 price, coming back to the issue", async () => {
  const res = await call("/checkout?return=%2Fnews%2Fissue-a");
  assert.equal(res.status, 303);
  assert.equal(res.headers.get("Location"), "https://checkout.stripe.com/c/pay/cs_test_1");
  const sent = calls.find((c) => c.path === "/v1/checkout/sessions").body;
  assert.equal(sent.mode, "subscription");
  assert.equal(sent["line_items[0][price]"], "price_4usd");
  assert.match(sent.success_url, /\/checkout\/done\?session_id=\{CHECKOUT_SESSION_ID\}&return=%2Fnews%2Fissue-a$/);
  assert.equal(sent.cancel_url, "https://thebitcoinpodcast.com/news/issue-a");
});

test("a paying reader gets the paid part; others do not", async () => {
  await uploadIssue();
  assert.equal((await call("/issues/issue-a")).status, 401);

  const cookie = await subscribe();
  const res = await call("/issues/issue-a", { headers: { Cookie: cookie } });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).html, "<section>paid part</section>");
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), "https://thebitcoinpodcast.com");
  assert.equal(res.headers.get("Access-Control-Allow-Credentials"), "true");

  const forged = cookie.replace(/.$/, (c) => (c === "a" ? "b" : "a"));
  assert.equal((await call("/issues/issue-a", { headers: { Cookie: forged } })).status, 401);
});

test("a cancelled subscription loses access at once, through the signed webhook", async () => {
  await uploadIssue();
  const cookie = await subscribe();
  const event = JSON.stringify({
    type: "customer.subscription.deleted",
    data: { object: { ...stripeState.subscription, status: "canceled" } },
  });
  const t = Math.floor(Date.now() / 1000);

  const unsigned = await call("/stripe/webhook", { method: "POST", body: event, headers: { "Stripe-Signature": `t=${t},v1=bad` } });
  assert.equal(unsigned.status, 400);
  assert.equal((await call("/issues/issue-a", { headers: { Cookie: cookie } })).status, 200);

  const sig = await hmacHex("whsec_x", `${t}.${event}`);
  const signed = await call("/stripe/webhook", { method: "POST", body: event, headers: { "Stripe-Signature": `t=${t},v1=${sig}` } });
  assert.equal(signed.status, 200);
  assert.equal((await call("/issues/issue-a", { headers: { Cookie: cookie } })).status, 403);
});

test("an old webhook signature is refused, so captured events cannot be replayed", async () => {
  const event = JSON.stringify({ type: "customer.subscription.updated", data: { object: { id: "sub_1" } } });
  const t = Math.floor(Date.now() / 1000) - 600;
  const sig = await hmacHex("whsec_x", `${t}.${event}`);
  const res = await call("/stripe/webhook", { method: "POST", body: event, headers: { "Stripe-Signature": `t=${t},v1=${sig}` } });
  assert.equal(res.status, 400);
});

test("sign-in links go only to paying emails, work once, and never reveal who pays", async () => {
  const ask = (email) => call("/login", { method: "POST", body: JSON.stringify({ email, return: "/news/issue-a" }) });

  const stranger = await ask("nobody@example.com");
  assert.equal(stranger.status, 200);
  assert.equal(calls.filter((c) => c.host === "api.resend.com").length, 0);

  await subscribe();
  calls = [];
  const member = await ask(" READER@example.com ");
  assert.deepEqual(await member.json(), await (await ask("nobody2@example.com")).json());
  const mail = calls.find((c) => c.host === "api.resend.com");
  assert.deepEqual(mail.body.to, ["reader@example.com"]);
  const link = mail.body.text.match(/https:\/\/\S+/)[0];

  const first = await worker.fetch(new Request(link), env);
  assert.match(first.headers.get("Location"), /^https:\/\/thebitcoinpodcast\.com\/news\/issue-a#tbp_session=/);
  assert.match(first.headers.get("Set-Cookie"), /HttpOnly; Secure; SameSite=Lax/);
  const again = await worker.fetch(new Request(link), env);
  assert.equal(again.headers.get("Location"), "https://thebitcoinpodcast.com/news/account?expired=1");

  // A second request inside a minute sends nothing more.
  calls = [];
  await ask("reader@example.com");
  assert.equal(calls.filter((c) => c.host === "api.resend.com").length, 0);
});

test("/me reports the subscription; billing opens Stripe's portal", async () => {
  assert.equal((await call("/me")).status, 401);
  const cookie = await subscribe();
  const me = await (await call("/me", { headers: { Cookie: cookie } })).json();
  assert.equal(me.email, "reader@example.com");
  assert.equal(me.active, true);
  assert.match(me.renews, /^\d{4}-\d{2}-\d{2}$/);
  const billing = await call("/account/billing", { headers: { Cookie: cookie } });
  assert.equal(billing.headers.get("Location"), "https://billing.stripe.com/p/session/1");
});

test("someone already paying is not sent to checkout twice", async () => {
  const cookie = await subscribe();
  const res = await call("/checkout?return=%2Fnews", { headers: { Cookie: cookie } });
  assert.equal(res.headers.get("Location"), "https://thebitcoinpodcast.com/news");
});

test("publishing needs the admin token; announcing emails each paying reader a one-tap link", async () => {
  const res = await call("/admin/issues/issue-a", { method: "PUT", body: JSON.stringify({ html: "x" }) });
  assert.equal(res.status, 401);
  await uploadIssue();
  await subscribe();
  calls = [];
  const sent = await call("/admin/announce/issue-a", { method: "POST", headers: { Authorization: "Bearer admin-token" } });
  assert.deepEqual(await sent.json(), { sent: 1 });
  const batch = calls.find((c) => c.path === "/emails/batch").body;
  assert.equal(batch.length, 1);
  assert.equal(batch[0].subject, "Fergulati Finds: Big week");
});

test("return paths stay on the site", () => {
  assert.equal(safeReturn("/news/x"), "/news/x");
  assert.equal(safeReturn("//evil.example"), "/news");
  assert.equal(safeReturn("https://evil.example"), "/news");
  assert.equal(safeReturn("/\\evil.example"), "/news");
});

test("on a workers.dev address the site sends the token in a header instead of a cookie", async () => {
  await uploadIssue();
  const res = await call("/checkout/done?session_id=cs_test_1&return=%2Fnews%2Fissue-a");
  const token = res.headers.get("Location").split("#tbp_session=")[1];
  const unlocked = await call("/issues/issue-a", { headers: { Authorization: `Member ${token}` } });
  assert.equal(unlocked.status, 200);
  assert.equal(unlocked.headers.get("Access-Control-Allow-Headers"), "Content-Type, Authorization");
  const forged = token.replace(/.$/, (c) => (c === "a" ? "b" : "a"));
  assert.equal((await call("/issues/issue-a", { headers: { Authorization: `Member ${forged}` } })).status, 401);
  const billing = await call("/account/billing", { method: "POST", headers: { Authorization: `Member ${token}` } });
  assert.deepEqual(await billing.json(), { url: "https://billing.stripe.com/p/session/1" });
});
