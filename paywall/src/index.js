// Paywall server for the paid tier of Fergulati Finds ($4 a month).
//
// The website is static, like a printed shop window. This Worker is the
// doorman: Stripe sells the ticket, the Worker checks it, and only then hands
// over the rest of the issue. See README.md in this folder for setup.
//
// KV layout (binding PAYWALL):
//   sub:<email>     {customerId, subscriptionId, status, periodEnd}, status also in metadata
//   cust:<id>       email for a Stripe customer
//   issue:<slug>    {html, title, headline} the paid part of an issue
//   login:<token>   {email, return}, 30 minute (or 7 day, in issue emails) sign-in link
//   throttle:<email> stops repeated sign-in emails within a minute

import { newIssueEmail, sendBatch, sendEmail, signInEmail } from "./email.js";
import { clearCookie, makeSession, readSession, sessionCookie } from "./session.js";
import { ACTIVE, periodEnd, stripe, verifyWebhook } from "./stripe.js";
import { isoDay, normalizeEmail, randomToken, safeEqual, safeReturn } from "./util.js";

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...headers } });

const redirect = (location, headers = {}) => new Response(null, { status: 303, headers: { Location: location, ...headers } });

function cors(env, response) {
  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", env.SITE_URL);
  headers.set("Access-Control-Allow-Credentials", "true");
  headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  headers.set("Vary", "Origin");
  headers.set("Cache-Control", "no-store");
  return new Response(response.body, { status: response.status, headers });
}

/* ─── Subscribers ─── */

export async function getSubscriber(env, email) {
  return email ? env.PAYWALL.get(`sub:${email}`, "json") : null;
}

export function isActive(record, now = Date.now()) {
  if (!record || !ACTIVE.has(record.status)) return false;
  // A day of grace covers a renewal webhook that arrives late.
  return !record.periodEnd || record.periodEnd * 1000 + 86400_000 > now;
}

async function saveSubscription(env, email, subscription) {
  const record = {
    customerId: subscription.customer,
    subscriptionId: subscription.id,
    status: subscription.status,
    periodEnd: periodEnd(subscription),
  };
  await env.PAYWALL.put(`sub:${email}`, JSON.stringify(record), { metadata: { status: record.status } });
  await env.PAYWALL.put(`cust:${subscription.customer}`, email);
  return record;
}

async function emailForCustomer(env, customerId) {
  const saved = await env.PAYWALL.get(`cust:${customerId}`);
  if (saved) return saved;
  const customer = await stripe(env, "GET", `customers/${customerId}`);
  return normalizeEmail(customer.email);
}

async function currentReader(env, request) {
  const email = await readSession(env.SESSION_SECRET, request);
  if (!email) return { email: null, record: null };
  return { email, record: await getSubscriber(env, email) };
}

/**
 * Sends a newly signed-in reader back to the site. The token rides in the URL
 * fragment, which browsers never send to any server, and the site moves it
 * into its own storage at once. The cookie covers a Worker on the site's domain.
 */
async function signedInRedirect(env, email, back) {
  const token = await makeSession(env.SESSION_SECRET, email);
  return redirect(`${env.SITE_URL}${back}#tbp_session=${token}`, { "Set-Cookie": sessionCookie(token) });
}

/* ─── Routes ─── */

async function checkout(env, request, url) {
  const back = safeReturn(url.searchParams.get("return"));
  const { email, record } = await currentReader(env, request);
  if (isActive(record)) return redirect(env.SITE_URL + back); // Already paying: no second subscription.
  const session = await stripe(env, "POST", "checkout/sessions", {
    mode: "subscription",
    line_items: [{ price: env.STRIPE_PRICE_ID, quantity: 1 }],
    allow_promotion_codes: "true",
    customer_email: email || undefined,
    success_url: `${env.API_URL}/checkout/done?session_id={CHECKOUT_SESSION_ID}&return=${encodeURIComponent(back)}`,
    cancel_url: env.SITE_URL + back,
  });
  return redirect(session.url);
}

async function checkoutDone(env, url) {
  const back = safeReturn(url.searchParams.get("return"));
  const id = url.searchParams.get("session_id") || "";
  if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return redirect(env.SITE_URL + back);
  const session = await stripe(env, "GET", `checkout/sessions/${id}?expand[]=subscription`);
  const email = normalizeEmail(session.customer_details?.email || session.customer_email);
  const subscription = session.subscription;
  if (session.status !== "complete" || !email || !subscription || typeof subscription !== "object") {
    return redirect(env.SITE_URL + back);
  }
  const record = await saveSubscription(env, email, subscription);
  if (!isActive(record)) return redirect(env.SITE_URL + back);
  return signedInRedirect(env, email, back);
}

async function webhook(env, request) {
  const payload = await request.text();
  const ok = await verifyWebhook(env.STRIPE_WEBHOOK_SECRET, payload, request.headers.get("Stripe-Signature"));
  if (!ok) return json({ error: "bad signature" }, 400);
  const event = JSON.parse(payload);
  const object = event.data?.object ?? {};

  if (event.type === "checkout.session.completed" && object.customer) {
    const email = normalizeEmail(object.customer_details?.email || object.customer_email);
    if (email) await env.PAYWALL.put(`cust:${object.customer}`, email);
  }
  if (event.type?.startsWith("customer.subscription.")) {
    // Read the subscription fresh, so events arriving out of order cannot undo a newer state.
    const subscription =
      event.type === "customer.subscription.deleted" ? object : await stripe(env, "GET", `subscriptions/${object.id}`);
    const email = await emailForCustomer(env, subscription.customer);
    if (email) await saveSubscription(env, email, subscription);
  }
  return json({ received: true });
}

async function login(env, request) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    // An empty or broken body is treated like an unknown email.
  }
  const email = normalizeEmail(body.email);
  // Same answer whether or not the email pays, so the form cannot be used to look people up.
  const done = json({ ok: true });
  if (!email) return done;
  if (await env.PAYWALL.get(`throttle:${email}`)) return done;
  await env.PAYWALL.put(`throttle:${email}`, "1", { expirationTtl: 60 });
  if (!isActive(await getSubscriber(env, email))) return done;
  const token = randomToken();
  await env.PAYWALL.put(`login:${token}`, JSON.stringify({ email, return: safeReturn(body.return) }), {
    expirationTtl: 1800,
  });
  await sendEmail(env, signInEmail(env, email, `${env.API_URL}/login/verify?token=${token}`));
  return done;
}

async function verifyLogin(env, url) {
  const token = url.searchParams.get("token") || "";
  const saved = token ? await env.PAYWALL.get(`login:${token}`, "json") : null;
  if (!saved) return redirect(`${env.SITE_URL}/news/account?expired=1`);
  await env.PAYWALL.delete(`login:${token}`); // One use only.
  return signedInRedirect(env, saved.email, safeReturn(saved.return));
}

async function me(env, request) {
  const { email, record } = await currentReader(env, request);
  if (!email) return json({ error: "signed out" }, 401);
  return json({ email, active: isActive(record), renews: isActive(record) ? isoDay(record.periodEnd) : undefined });
}

async function paidIssue(env, request, slug) {
  const { email, record } = await currentReader(env, request);
  if (!email) return json({ error: "signed out" }, 401);
  if (!isActive(record)) return json({ error: "no active subscription" }, 403);
  const issue = await env.PAYWALL.get(`issue:${slug}`, "json");
  if (!issue) return json({ error: "not found" }, 404);
  return json({ html: issue.html });
}

/** POST answers with Stripe's billing page address for the site to open; GET (cookie mode) redirects. */
async function billing(env, request) {
  const { record } = await currentReader(env, request);
  if (!record?.customerId) {
    return request.method === "POST" ? json({ error: "no subscription" }, 404) : redirect(`${env.SITE_URL}/news/account`);
  }
  const portal = await stripe(env, "POST", "billing_portal/sessions", {
    customer: record.customerId,
    return_url: `${env.SITE_URL}/news/account`,
  });
  return request.method === "POST" ? json({ url: portal.url }) : redirect(portal.url);
}

/* ─── Publishing (scripts/paywall in the site, with ADMIN_TOKEN) ─── */

function isAdmin(env, request) {
  const auth = request.headers.get("Authorization") || "";
  return Boolean(env.ADMIN_TOKEN) && safeEqual(auth, `Bearer ${env.ADMIN_TOKEN}`);
}

async function putIssue(env, request, slug) {
  const { html, title, headline } = await request.json();
  if (typeof html !== "string" || !html) return json({ error: "html required" }, 400);
  await env.PAYWALL.put(`issue:${slug}`, JSON.stringify({ html, title, headline }));
  return json({ saved: slug });
}

async function activeEmails(env) {
  const emails = [];
  let cursor;
  do {
    const page = await env.PAYWALL.list({ prefix: "sub:", cursor });
    for (const key of page.keys) {
      if (ACTIVE.has(key.metadata?.status)) emails.push(key.name.slice(4));
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return emails;
}

async function announce(env, slug) {
  const issue = await env.PAYWALL.get(`issue:${slug}`, "json");
  if (!issue) return json({ error: "upload the issue first" }, 404);
  const emails = [];
  for (const email of await activeEmails(env)) {
    if (!isActive(await getSubscriber(env, email))) continue;
    const token = randomToken();
    // Issue emails carry a week-long sign-in link, so one tap opens the full issue.
    await env.PAYWALL.put(`login:${token}`, JSON.stringify({ email, return: `/news/${slug}` }), {
      expirationTtl: 7 * 86400,
    });
    emails.push(newIssueEmail(env, email, issue, `${env.API_URL}/login/verify?token=${token}`));
  }
  await sendBatch(env, emails);
  return json({ sent: emails.length });
}

/* ─── Router ─── */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const method = request.method;
    try {
      if (method === "OPTIONS") return cors(env, new Response(null, { status: 204 }));
      if (method === "GET" && path === "/checkout") return await checkout(env, request, url);
      if (method === "GET" && path === "/checkout/done") return await checkoutDone(env, url);
      if (method === "POST" && path === "/stripe/webhook") return await webhook(env, request);
      if (method === "POST" && path === "/login") return cors(env, await login(env, request));
      if (method === "GET" && path === "/login/verify") return await verifyLogin(env, url);
      if (method === "GET" && path === "/me") return cors(env, await me(env, request));
      if (method === "GET" && path === "/account/billing") return await billing(env, request);
      if (method === "POST" && path === "/account/billing") return cors(env, await billing(env, request));
      if (method === "GET" && path === "/logout") {
        return redirect(env.SITE_URL + safeReturn(url.searchParams.get("return")), { "Set-Cookie": clearCookie() });
      }
      const issue = path.match(/^\/issues\/([a-z0-9-]+)$/);
      if (method === "GET" && issue) return cors(env, await paidIssue(env, request, issue[1]));

      const admin = path.match(/^\/admin\/(issues|announce)\/([a-z0-9-]+)$/);
      if (admin) {
        if (!isAdmin(env, request)) return json({ error: "unauthorized" }, 401);
        if (method === "PUT" && admin[1] === "issues") return await putIssue(env, request, admin[2]);
        if (method === "POST" && admin[1] === "announce") return await announce(env, admin[2]);
      }
      if (path === "/") return json({ service: "Fergulati Finds paywall" });
      return json({ error: "not found" }, 404);
    } catch (error) {
      console.error(error);
      return json({ error: "server error" }, 500);
    }
  },
};
