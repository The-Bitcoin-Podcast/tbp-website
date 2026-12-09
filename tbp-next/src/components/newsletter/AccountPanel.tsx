"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PAID_OPEN, PAYWALL_API } from "@/lib/subscription";
import { clearSession, memberFetch } from "@/lib/member-session";

type Me = { email: string; active: boolean; renews?: string } | null;

const longDate = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });

/** Only paths on this site, so a crafted link cannot bounce a reader elsewhere. */
function returnPath(): string {
  const value = new URLSearchParams(window.location.search).get("return") || "/news";
  return value.startsWith("/") && !value.startsWith("//") ? value : "/news";
}

/**
 * Sign in by emailed link, or, when signed in, manage the subscription in
 * Stripe's own billing page and sign out. Talks only to the paywall server.
 */
export function AccountPanel() {
  const [me, setMe] = useState<Me | undefined>(undefined);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    if (!PAID_OPEN) return;
    memberFetch("/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((body: Me) => setMe(body))
      .catch(() => setMe(null));
  }, []);

  async function openBilling() {
    const res = await memberFetch("/account/billing", { method: "POST" }).catch(() => null);
    const body = res?.ok ? ((await res.json()) as { url?: string }) : null;
    if (body?.url) window.location.href = body.url;
  }

  async function signOut() {
    clearSession();
    // Also clears the cookie when the server shares the site's domain.
    await fetch(`${PAYWALL_API}/logout`, { credentials: "include", redirect: "manual" }).catch(() => null);
    setMe(null);
  }

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setState("sending");
    try {
      const res = await fetch(`${PAYWALL_API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, return: returnPath() }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (!PAID_OPEN) {
    return <p className="mt-10 rounded-2xl bg-surface-light p-6">Paid subscriptions open soon.</p>;
  }

  if (me) {
    return (
      <div className="mt-10 rounded-2xl bg-surface-light p-6 sm:p-8">
        <p className="nl-label nl-label-accent">Signed in</p>
        <p className="mt-3 text-lg font-semibold">{me.email}</p>
        <p className="mt-2 text-muted">
          {me.active
            ? `Your paid subscription is active${me.renews ? ` and renews on ${longDate(me.renews)}` : ""}.`
            : "There is no active paid subscription on this email."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openBilling}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
          >
            Manage or cancel
          </button>
          <button
            type="button"
            onClick={signOut}
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={signIn} className="mt-10 rounded-2xl bg-surface-light p-6 sm:p-8">
      <label htmlFor="account-email" className="nl-label nl-label-accent">
        Sign in
      </label>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          id="account-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-border bg-background px-[22px] py-4 text-base"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-brand px-7 py-4 text-base font-semibold text-foreground hover:bg-brand-hover disabled:opacity-60"
        >
          {state === "sending" ? "Sending" : "Email me a link"}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted" role="status">
        {state === "sent" && "If that email has a paid subscription, a sign-in link is on its way. It works for 30 minutes."}
        {state === "error" && "Something went wrong. Try again in a minute."}
      </p>
    </form>
  );
}
