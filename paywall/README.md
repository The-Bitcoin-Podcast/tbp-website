# Fergulati Finds paywall ($4 a month)

The website is static and its repo is public, like a shop window: anyone can
see what is in it. This Cloudflare Worker is the door to the back room.

- **Stripe** sells the $4 a month subscription.
- **This Worker** (at `members.thebitcoinpodcast.com`) checks who has paid and
  hands the rest of each paid issue only to them.
- **Resend** emails sign-in links and the "new issue" note.

## How a reader moves through it

1. On a paid issue they read the brief and the first story, then hit the paywall.
2. "Subscribe for $4 a month" opens Stripe Checkout.
3. After paying they land back on the same issue, signed in, and the rest of it appears.
4. On another device they use **Sign in** on `/news/account`, get an emailed
   link, and tap it. No passwords.
5. "Manage or cancel" on `/news/account` opens Stripe's own billing page.
   Cancelling ends access when the paid month runs out.

## One-time setup

Do everything in Stripe **test mode** first. Never paste a key into chat or
into a file in this repo; secrets go straight into Cloudflare.

1. **Cloudflare**: make a free account and add `thebitcoinpodcast.com` to it
   (or at least the `members` subdomain's DNS).
2. In this folder: `npm install`, then `npx wrangler login`.
3. `npx wrangler kv namespace create PAYWALL` and paste the id into `wrangler.toml`.
4. **Stripe**: from Developers > API keys copy the test secret key, then run
   `STRIPE_SECRET_KEY=sk_test_... node scripts/setup-stripe.mjs`.
   It makes the $4 a month price and the webhook, and prints the price id
   (paste into `wrangler.toml`) and the webhook secret.
   In Stripe, open Settings > Billing > Customer portal and click Save once,
   so "Manage or cancel" works.
5. **Resend**: make an account, verify the `thebitcoinpodcast.com` domain, and
   create an API key.
6. Save the secrets, one at a time (each command asks for the value):

   ```
   npx wrangler secret put STRIPE_SECRET_KEY
   npx wrangler secret put STRIPE_WEBHOOK_SECRET
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put SESSION_SECRET   # any long random string
   npx wrangler secret put ADMIN_TOKEN      # another long random string, for publishing
   ```

7. Uncomment the `routes` line in `wrangler.toml`, then `npx wrangler deploy`.
8. In GitHub, Settings > Secrets and variables > Actions > Variables, add
   `PAYWALL_API` = `https://members.thebitcoinpodcast.com`. The next deploy
   turns on every subscribe button.
9. Try it with Stripe's test card `4242 4242 4242 4242`.

**Going live:** run step 4 again with the live key (`sk_live_...`), put the
live price id in `wrangler.toml`, update the two Stripe secrets, and deploy.

## Publishing a paid issue

Keep the full issue outside this repo (for example in your newsletter folder).
From `tbp-next`:

```
PAYWALL_API=https://members.thebitcoinpodcast.com PAYWALL_ADMIN_TOKEN=... \
  npm run paywall:publish -- "/path/to/full-issue.md"
```

It writes the free preview to `content/news/<slug>.md` (commit and push it as
usual) and uploads the paid part. Once the preview is live, run it again with
`--announce` to email every paying reader a one-tap link. `--dry-run` writes
the preview and nothing else.

## Tests

`npm test` runs the whole flow against fake Stripe and Resend: checkout,
unlocking, cancelling by webhook, forged cookies, replayed webhooks, sign-in
links that work once, and publishing.
