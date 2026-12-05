// The reader's sign-in, kept in one signed cookie. Like a wristband at a
// venue: it says which email paid, and the signature shows we issued it.
// Whether that email still has an active subscription is checked on every
// request, so cancelling takes effect without touching the cookie.

import { b64url, hmacHex, safeEqual, unb64url } from "./util.js";

export const COOKIE = "tbp_member";
const MAX_AGE = 60 * 60 * 24 * 60; // 60 days

export async function makeSession(secret, email, now = Date.now()) {
  const exp = Math.floor(now / 1000) + MAX_AGE;
  const body = `${b64url(email)}.${exp}`;
  return `${body}.${await hmacHex(secret, body)}`;
}

/**
 * The wristband can arrive two ways: as a cookie (when the Worker shares the
 * site's domain) or in an Authorization header (when it runs on its own
 * workers.dev address, where browsers block cross-site cookies and the site
 * keeps the token in its own storage instead).
 */
export async function readSession(secret, request, now = Date.now()) {
  const auth = request.headers.get("Authorization") || "";
  const cookie = request.headers.get("Cookie") || "";
  const value = auth.startsWith("Member ")
    ? auth.slice(7).trim()
    : cookie
        .split(/;\s*/)
        .find((part) => part.startsWith(`${COOKIE}=`))
        ?.slice(COOKIE.length + 1);
  if (!value) return null;
  const [email64, exp, sig] = value.split(".");
  if (!email64 || !exp || !sig) return null;
  if (!safeEqual(sig, await hmacHex(secret, `${email64}.${exp}`))) return null;
  if (Number(exp) * 1000 < now) return null;
  try {
    return unb64url(email64);
  } catch {
    return null;
  }
}

export function sessionCookie(value) {
  return `${COOKIE}=${value}; Max-Age=${MAX_AGE}; Path=/; HttpOnly; Secure; SameSite=Lax`;
}

export function clearCookie() {
  return `${COOKIE}=; Max-Age=0; Path=/; HttpOnly; Secure; SameSite=Lax`;
}
