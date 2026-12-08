// Render a three.js b-roll scene to an H.264 clip, one frame at a time on a fixed clock,
// so the same spec always gives the same video. Called by broll.py for `kind: three`.
//
//   node render.mjs <scene> <out.mp4> <seconds> <fps> <spec json>
//
// A scene is scenes/<scene>.html. It must set window.ready = true once loaded and expose
// window.renderAt(t) (t in seconds), drawing that moment synchronously.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../../..");
const [scene, out, seconds = "16", fps = "30", specJson = "{}"] = process.argv.slice(2);
const W = 1920, H = 1080;
const CHROME = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Google\\Chrome\\Application\\chrome.exe"),
  "/usr/bin/google-chrome", "/usr/bin/chromium",
].find((p) => p && fs.existsSync(p));
// Metal on a Mac, Direct3D 11 on Windows, the default (GL/Vulkan) elsewhere.
const ANGLE = { darwin: "--use-angle=metal", win32: "--use-angle=d3d11" }[process.platform];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".ttf": "font/ttf", ".css": "text/css", ".json": "application/json", ".png": "image/png" };

// ES modules don't load from file://, so serve the repo on localhost while rendering.
const server = http.createServer((req, res) => {
  const p = path.join(repo, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(repo) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
    if (process.env.THREE_DEBUG) console.error("404", req.url);
    res.writeHead(404); return res.end();
  }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true,
  args: [...(ANGLE ? [ANGLE] : []), "--enable-gpu", "--ignore-gpu-blocklist", "--hide-scrollbars",
         "--no-first-run", "--no-default-browser-check", "--use-mock-keychain", "--password-store=basic",
         "--disable-extensions", `--window-size=${W},${H}`],
  protocolTimeout: 900000, timeout: 600000, dumpio: !!process.env.THREE_DEBUG,
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
let ffmpeg;
try {
  const page = await browser.newPage();
  page.on("console", (m) => { if (m.type() === "error") console.error("scene:", m.text()); });
  page.on("pageerror", (e) => console.error("scene error:", e.message));
  const rel = path.relative(repo, path.join(here, "scenes", `${scene}.html`)).split(path.sep).join("/");
  const url = `http://127.0.0.1:${port}/${rel}#${encodeURIComponent(specJson)}`;
  await page.goto(url, { waitUntil: "load", timeout: 600000 });
  await page.waitForFunction("window.ready === true", { timeout: 600000 });

  ffmpeg = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-r", fps, "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", out],
    { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((res, rej) => ffmpeg.on("close", (c) => (c ? rej(new Error(`ffmpeg ${c}`)) : res())));
  const n = Math.round(Number(seconds) * Number(fps));
  for (let i = 0; i < n; i++) {
    await page.evaluate((t) => window.renderAt(t), i / Number(fps));
    const jpg = await page.screenshot({ type: "jpeg", quality: 94, optimizeForSpeed: true });
    if (!ffmpeg.stdin.write(jpg)) await new Promise((r) => ffmpeg.stdin.once("drain", r));
  }
  ffmpeg.stdin.end();
  await done;
  console.log(`rendered ${n} frames -> ${out}`);
} finally {
  await browser.close();
  server.close();
}
