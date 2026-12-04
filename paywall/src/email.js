// Email through Resend (resend.com). One sender address, verified there.

import { escapeHtml } from "./util.js";

async function resend(env, path, payload) {
  const res = await fetch(`https://api.resend.com/${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

function layout(heading, paragraphs, button) {
  const body = paragraphs.map((p) => `<p style="margin:0 0 16px;line-height:1.6">${p}</p>`).join("");
  return `<!doctype html><html><body style="margin:0;background:#f4f4f2;font-family:Inter,Helvetica,Arial,sans-serif;color:#101010">
<div style="max-width:560px;margin:0 auto;padding:32px 24px">
<p style="margin:0 0 24px;font-weight:800;letter-spacing:0.02em">FERGULATI FINDS <span style="color:#f7931a">&#9679;</span></p>
<div style="background:#ffffff;border-radius:16px;padding:32px">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.2">${heading}</h1>
${body}
<p style="margin:24px 0 0"><a href="${escapeHtml(button.href)}" style="display:inline-block;background:#f7931a;color:#101010;font-weight:700;text-decoration:none;padding:14px 24px;border-radius:999px">${escapeHtml(button.label)}</a></p>
</div>
<p style="margin:24px 0 0;font-size:12px;color:#5c5c5c">From The Bitcoin Podcast Network. Manage or cancel your subscription from your account page on thebitcoinpodcast.com.</p>
</div></body></html>`;
}

export function signInEmail(env, to, link) {
  return {
    from: env.EMAIL_FROM,
    to: [to],
    subject: "Your Fergulati Finds sign-in link",
    html: layout(
      "Sign in to Fergulati Finds",
      ["Tap the button to sign in on this device. The link works once, for 30 minutes.", "Didn't ask for this? You can ignore it."],
      { href: link, label: "Sign in" }
    ),
    text: `Sign in to Fergulati Finds: ${link}\n\nThe link works once, for 30 minutes.`,
  };
}

export function newIssueEmail(env, to, issue, link) {
  return {
    from: env.EMAIL_FROM,
    to: [to],
    subject: issue.headline ? `Fergulati Finds: ${issue.headline}` : "A new Fergulati Finds is out",
    html: layout(
      escapeHtml(issue.headline || "This week's issue is out"),
      [
        escapeHtml(issue.title || "The new issue of Fergulati Finds is ready."),
        "The button opens the full issue and signs you in on that device.",
      ],
      { href: link, label: "Read the full issue" }
    ),
    text: `${issue.headline || "This week's issue is out"}\n\nRead the full issue: ${link}`,
  };
}

export function sendEmail(env, message) {
  return resend(env, "emails", message);
}

/** Resend takes up to 100 messages per batch call. */
export async function sendBatch(env, messages) {
  for (let i = 0; i < messages.length; i += 100) {
    await resend(env, "emails/batch", messages.slice(i, i + 100));
  }
}
