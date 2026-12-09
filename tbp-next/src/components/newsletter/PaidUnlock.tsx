"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PAID_OPEN } from "@/lib/subscription";
import { memberFetch } from "@/lib/member-session";

/**
 * Shows its children (the paywall) to everyone, then asks the paywall server
 * for the rest of the issue. The server answers only a signed-in reader with an
 * active subscription; for them the paywall is replaced by the paid stories,
 * deep dive and numbers, rendered with the same markup as the free part.
 */
export function PaidUnlock({ slug, children }: { slug: string; children: ReactNode }) {
  const [html, setHtml] = useState<string | null>(null);

  useEffect(() => {
    if (!PAID_OPEN) return;
    let cancelled = false;
    memberFetch(`/issues/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { html?: string } | null) => {
        if (cancelled || !body?.html) return;
        setHtml(body.html);
        // The contents list pointed locked stories at the paywall; point them home.
        document.querySelectorAll<HTMLAnchorElement>("a.nl-contents-locked[data-target]").forEach((a) => {
          a.href = `#${a.dataset.target}`;
          a.classList.remove("nl-contents-locked");
          a.querySelector("svg")?.remove();
        });
        document.querySelectorAll(".nl-paid-tag").forEach((tag) => tag.classList.add("nl-paid-tag-open"));
      })
      .catch(() => {
        // Offline or the server is down: the paywall stays, which is the safe side.
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (html) return <div data-paid-content dangerouslySetInnerHTML={{ __html: html }} />;
  return <>{children}</>;
}
