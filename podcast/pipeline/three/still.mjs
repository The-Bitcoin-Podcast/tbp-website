// Render chosen moments of a three.js b-roll scene to PNG stills, for checking a scene without a full render.
//
//   node still.mjs <scene> <out prefix> <t1,t2,...> [spec json]
//
// Writes <out prefix>-<t>.png for each time, and prints how long each frame took to draw.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../../..");
const [scene, prefix, times = "1,4,7", specJson = "{}"] = process.argv.slice(2);
const W = 1920, H = 1080;
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".ttf": "font/ttf", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };

const server = http.createServer((req, res) => {
  const p = path.join(repo, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(repo) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true,
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--hide-scrollbars", "--no-first-run",
         "--no-default-browser-check", "--use-mock-keychain", "--password-store=basic", "--disable-extensions",
         `--window-size=${W},${H}`],
  protocolTimeout: 900000, timeout: 600000, defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
let failed = false;
try {
  const page = await browser.newPage();
  page.on("console", (m) => { if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) { failed = true; console.error("scene:", m.text()); } });
  page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith("favicon.ico")) { failed = true; console.error("missing:", r.url()); } });
  page.on("pageerror", (e) => { failed = true; console.error("scene error:", e.message); });
  const rel = path.relative(repo, path.join(here, "scenes", `${scene}.html`)).split(path.sep).join("/");
  await page.goto(`http://127.0.0.1:${port}/${rel}#${encodeURIComponent(specJson)}`, { waitUntil: "load", timeout: 600000 });
  await page.waitForFunction("window.ready === true", { timeout: 600000 });
  for (const t of times.split(",").map(Number)) {
    const t0 = Date.now();
    await page.evaluate((x) => window.renderAt(x), t);
    const ms = Date.now() - t0;
    const out = `${prefix}-${t}.png`;
    await page.screenshot({ path: out, type: "png" });
    console.log(`t=${t} drew in ${ms} ms -> ${out}`);
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
