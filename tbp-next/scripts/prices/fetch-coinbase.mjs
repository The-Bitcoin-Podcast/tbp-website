#!/usr/bin/env node
/**
 * Saves Coinbase Exchange daily candles for the newsletter price charts.
 *
 *   node scripts/prices/fetch-coinbase.mjs [--from 2026-07-01] [--to 2026-11-28] [BTC-USD ETH-USD]
 *
 * Uses the public candles endpoint (no key). Each product is written to
 * data/prices/coinbase/<PRODUCT>.json as one row per UTC day, oldest first,
 * merged with what is already there. The site build reads these files and
 * never calls Coinbase itself, so a chart only changes when someone reruns
 * this script and commits the result. Today's candle is still open, so the
 * default range stops at yesterday.
 */
import fs from "fs";
import path from "path";

const API = "https://api.exchange.coinbase.com/products";
const DAY = 86400;
const OUT_DIR = path.join(process.cwd(), "data", "prices", "coinbase");

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at === -1 ? fallback : args.splice(at, 2)[1];
};
const yesterday = new Date(Date.now() - DAY * 1000).toISOString().slice(0, 10);
const to = flag("to", yesterday);
const from = flag("from", "2026-07-01");
const products = args.length ? args : ["BTC-USD", "ETH-USD"];

const seconds = (date) => Date.parse(`${date}T00:00:00Z`) / 1000;

async function candles(product, start, end) {
  const url = `${API}/${product}/candles?granularity=${DAY}&start=${new Date(start * 1000).toISOString()}&end=${new Date(end * 1000).toISOString()}`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": "tbp-newsletter-charts" } });
    if (res.ok) return res.json();
    if (attempt === 4) throw new Error(`${product}: ${res.status} ${await res.text()}`);
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
}

for (const product of products) {
  const file = path.join(OUT_DIR, `${product}.json`);
  const rows = new Map(
    fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8")).days.map((d) => [d.date, d])
      : []
  );
  // The endpoint returns at most 300 candles per request.
  for (let start = seconds(from); start <= seconds(to); start += 300 * DAY) {
    const end = Math.min(start + 299 * DAY, seconds(to));
    for (const [time, low, high, open, close] of await candles(product, start, end)) {
      const date = new Date(time * 1000).toISOString().slice(0, 10);
      if (date <= to) rows.set(date, { date, open, high, low, close });
    }
  }
  const days = [...rows.values()].sort((a, b) => a.date.localeCompare(b.date));
  fs.mkdirSync(OUT_DIR, { recursive: true });
  // One day per line keeps diffs readable when the file is refreshed.
  const header = {
    product,
    source: "Coinbase Exchange public daily candles (UTC days)",
    fetched: new Date().toISOString(),
  };
  const body = Object.entries(header)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join("\n");
  const lines = days.map((d) => `    ${JSON.stringify(d)}`).join(",\n");
  fs.writeFileSync(file, `{\n${body}\n  "days": [\n${lines}\n  ]\n}\n`);
  console.log(`${product}: ${days.length} days, ${days[0]?.date} to ${days.at(-1)?.date}`);
}
