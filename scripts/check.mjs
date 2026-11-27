// Loads every page of the production build in a real browser (Playwright) at
// phone, tablet, laptop and wide-desktop sizes, and checks that it works:
//   - page returns 200 (404 page returns 404), no console errors or failed requests
//   - no horizontal scrolling, every image loads
//   - one <h1>, title/description/canonical/og tags present and absolute
// Full-page screenshots go to ./screenshots (git-ignored).
//
//   npm run build && npm test
// Set BASE_URL to test a deployed site instead of the local build.

import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shots = join(root, "screenshots");
mkdirSync(shots, { recursive: true });

let server;
let base = process.env.BASE_URL;
if (!base) {
  server = spawn(process.execPath, [join(root, "scripts/serve.mjs")], { env: { ...process.env, PORT: "4179" } });
  base = "http://localhost:4179";
  await new Promise((r) => server.stdout.once("data", r));
}

const pages = [
  "/",
  "/brands",
  "/products/d-nex-vitamin-d3-k2",
  "/products/apex",
  "/services",
  "/cosrx-success-story",
  "/divisions",
  "/about",
  "/contact",
  "/this-page-does-not-exist",
];
const viewports = [
  { name: "phone", width: 375, height: 812, isMobile: true, hasTouch: true },
  { name: "tablet", width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: "small-laptop", width: 1024, height: 768 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "wide", width: 1920, height: 1080 },
];
const onlyShots = process.argv.includes("--no-shots") ? false : true;

const browser = await chromium.launch();
const problems = [];

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: !!vp.isMobile,
    hasTouch: !!vp.hasTouch,
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  // Third-party embeds (the Google map) are not part of the test.
  await context.route(/google\.com\/maps|gstatic|googleapis/, (r) => r.abort());

  for (const path of pages) {
    const page = await context.newPage();
    const issues = [];
    const expected = path.startsWith("/this-page") ? 404 : 200;
    page.on("console", (m) => {
      const text = m.text();
      if (m.type() !== "error" || /net::ERR_FAILED/.test(text)) return;
      if (expected === 404 && /status of 404/.test(text)) return; // the 404 page itself
      issues.push(`console: ${text}`);
    });
    page.on("pageerror", (e) => issues.push(`page error: ${e.message}`));
    page.on("requestfailed", (r) => !/google/.test(r.url()) && issues.push(`failed request: ${r.url()}`));

    const res = await page.goto(base + path, { waitUntil: "networkidle" });
    if (res.status() !== expected) issues.push(`status ${res.status()} (expected ${expected})`);

    // Scroll through so lazy images load, then back to top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState("networkidle");

    const report = await page.evaluate(() => {
      const meta = (sel) => document.head.querySelector(sel)?.getAttribute("content") || null;
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        wide: [...document.querySelectorAll("body *")]
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
          .slice(0, 3)
          .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`),
        brokenImages: [...document.images]
          .filter((i) => i.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && (!i.complete || i.naturalWidth === 0))
          .map((i) => i.currentSrc || i.src),
        h1: document.querySelectorAll("h1").length,
        title: document.title,
        description: meta('meta[name="description"]'),
        canonical: document.head.querySelector('link[rel="canonical"]')?.href || null,
        ogImage: meta('meta[property="og:image"]'),
        ogTitle: meta('meta[property="og:title"]'),
      };
    });

    if (report.overflow > 0) issues.push(`horizontal overflow ${report.overflow}px: ${report.wide.join(", ")}`);
    if (report.brokenImages.length) issues.push(`broken images: ${report.brokenImages.join(", ")}`);
    if (report.h1 !== 1) issues.push(`${report.h1} <h1> elements`);
    if (!report.title || !report.description) issues.push("missing title or description");
    if (!report.ogImage?.startsWith("https://") || !report.ogTitle) issues.push("missing absolute og:image / og:title");
    if (expected === 200 && !report.canonical) issues.push("missing canonical");

    if (onlyShots) {
      // Render deferred sections so the full-page capture shows everything.
      await page.addStyleTag({ content: ".defer-render{content-visibility:visible!important}" });
      const file = `${vp.name}${path === "/" ? "-home" : path.replace(/\//g, "-")}.png`;
      await page.screenshot({ path: join(shots, file), fullPage: true });
    }

    const tag = `${vp.name.padEnd(6)} ${path}`;
    if (issues.length) {
      problems.push(...issues.map((i) => `${tag}: ${i}`));
      console.log(`✗ ${tag}\n    ${issues.join("\n    ")}`);
    } else {
      console.log(`✓ ${tag}`);
    }
    await page.close();
  }
  await context.close();
}

await browser.close();
server?.kill();

console.log(problems.length ? `\n${problems.length} problem(s) found` : "\nAll pages passed");
process.exit(problems.length ? 1 : 0);
