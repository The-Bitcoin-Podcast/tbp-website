"use client";

import { PAYWALL_API } from "./subscription";

/**
 * A paying reader's sign-in token, kept in this browser. The paywall server
 * can run on its own workers.dev address, where browsers refuse cross-site
 * cookies, so the token comes back from checkout or an emailed link in the
 * URL fragment and is sent along in a header. The server checks its signature
 * and the subscription on every request.
 */
const KEY = "tbp_member_session";

/** Moves a token from the URL fragment into storage and tidies the address bar. */
export function captureSession(): void {
  const match = window.location.hash.match(/tbp_session=([\w.-]+)/);
  if (!match) return;
  try {
    localStorage.setItem(KEY, match[1]);
  } catch {
    // Private mode without storage: the cookie path still works on a shared domain.
  }
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

export function clearSession(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing stored.
  }
}

/** fetch() to the paywall server, carrying the sign-in token when there is one. */
export function memberFetch(route: string, init: RequestInit = {}): Promise<Response> {
  captureSession(); // In case this runs before the layout's own capture.
  let token: string | null = null;
  try {
    token = localStorage.getItem(KEY);
  } catch {
    token = null;
  }
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Member ${token}`);
  return fetch(`${PAYWALL_API}${route}`, { ...init, headers, credentials: "include" });
}
