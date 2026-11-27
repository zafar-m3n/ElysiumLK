// Interaction checks for the production build (Playwright). The contact form
// submission is intercepted, so no real message is sent.
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const server = spawn(process.execPath, [join(root, "scripts/serve.mjs")], { env: { ...process.env, PORT: "4180" } });
await new Promise((r) => server.stdout.once("data", r));
const base = "http://localhost:4180";
const browser = await chromium.launch();
const results = [];
const check = (name, ok, detail = "") => {
  results.push(ok);
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` (${detail})` : ""}`);
};

try {
  // Desktop: director popover, client navigation, gallery
  const desk = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  desk.on("pageerror", (e) => errors.push(e.message));
  desk.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await desk.goto(base + "/", { waitUntil: "networkidle" });
  await desk.getByRole("button", { name: "Directors" }).hover();
  check("director popover shows on hover", await desk.getByRole("link", { name: "+94 743 115 383" }).first().isVisible());
  await desk.mouse.move(10, 600);
  await desk.waitForTimeout(300);
  await desk.getByRole("button", { name: "Directors" }).click();
  check("director popover opens on click/tap", await desk.getByRole("link", { name: "elysiumglobal.raisulhaq@gmail.com" }).first().isVisible());
  await desk.keyboard.press("Escape");
  await desk.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services" }).click();
  await desk.waitForURL("**/services");
  await desk.waitForFunction(() => document.title.startsWith("Brand Distribution"), null, { timeout: 3000 }).catch(() => {});
  check("client-side navigation updates title", (await desk.title()).startsWith("Brand Distribution"), await desk.title());
  await desk.goto(base + "/products/d-nex-vitamin-d3-k2", { waitUntil: "networkidle" });
  const firstSrc = await desk.locator("main img").first().getAttribute("src");
  await desk.getByRole("button", { name: /Show photo 3/ }).click();
  const newSrc = await desk.locator("main img").first().getAttribute("src");
  check("D-NEX gallery switches photo", firstSrc !== newSrc);
  check("no hydration or runtime errors", errors.length === 0, errors.join(" | "));

  // Navbar: brands panel, and the bar slimming with an orange line on scroll
  await desk.goto(base + "/", { waitUntil: "networkidle" });
  await desk.getByRole("button", { name: "Show all brands" }).click();
  check("brands panel opens from the navbar", await desk.locator("header").getByRole("link", { name: "See all brands" }).isVisible());
  await desk.locator("header").getByRole("link", { name: "LANEIGE" }).click();
  await desk.waitForURL("**/brands#laneige");
  await desk.waitForTimeout(800);
  const laneige = await desk.evaluate(() => {
    const r = document.getElementById("laneige").getBoundingClientRect();
    return { top: Math.round(r.top), targeted: document.getElementById("laneige").dataset.active === "true" };
  });
  check("a brand in the navbar panel opens that brand on the Brands page", laneige.targeted && laneige.top >= 0 && laneige.top < 800, JSON.stringify(laneige));
  await desk.goto(base + "/", { waitUntil: "networkidle" });
  await desk.getByRole("button", { name: "Show all brands" }).click();
  await desk.keyboard.press("Escape");
  await desk.waitForTimeout(600);
  check("brands panel closes with Escape", !(await desk.locator("header").getByRole("link", { name: "See all brands" }).isVisible()));
  const shadowAtTop = await desk.evaluate(() => getComputedStyle(document.querySelector("header")).boxShadow);
  await desk.mouse.wheel(0, 600);
  await desk.waitForTimeout(500);
  const shadowScrolled = await desk.evaluate(() => getComputedStyle(document.querySelector("header")).boxShadow);
  check("navbar gains a shadow on scroll", shadowAtTop !== shadowScrolled);

  // Signature moment: the three faces fold into the cube, then light one at a time
  await desk.evaluate(() => window.scrollTo(0, 0));
  await desk.waitForTimeout(400);
  const fold = () => desk.evaluate(() => Number(document.querySelector('[aria-labelledby="facets-title"]').style.getPropertyValue("--fold")));
  const lit = () =>
    desk.evaluate(() => [...document.querySelectorAll('[aria-labelledby="facets-title"] svg polygon[fill^="var"]')].map((p) => p.style.opacity));
  const f0 = await fold();
  await desk.evaluate(() => document.querySelectorAll('[aria-labelledby="facets-title"] ol > li')[1].scrollIntoView({ block: "center" }));
  await desk.waitForTimeout(700);
  const f1 = await fold();
  const l1 = await lit();
  check("faces start apart and fold into the cube", f0 < 0.6 && f1 === 1, `${f0} -> ${f1}`);
  check("the face for the part being read lights up", l1.filter((o) => o === "1").length === 1 && l1[1] === "1", l1.join(","));
  const reduced = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await reduced.goto(base + "/", { waitUntil: "networkidle" });
  const rf = await reduced.evaluate(() => document.querySelector('[aria-labelledby="facets-title"]').style.getPropertyValue("--fold"));
  check("with reduced motion, the cube is shown assembled", rf === "1", rf);
  await reduced.close();

  // Navbar: Company dropdown and the own-brands column
  await desk.goto(base + "/", { waitUntil: "networkidle" });
  await desk.mouse.move(0, 400);
  await desk.getByRole("navigation", { name: "Main" }).getByRole("button", { name: /Company/ }).hover();
  await desk.waitForTimeout(300);
  check("Company menu lists About, Divisions and COSRX story", await desk.getByRole("group", { name: "Company pages" }).getByRole("link", { name: /COSRX story/ }).isVisible());
  await desk.getByRole("group", { name: "Company pages" }).getByRole("link", { name: /Divisions/ }).click();
  await desk.waitForURL("**/divisions");
  await desk.waitForTimeout(500);
  check("Company menu navigates and closes", !(await desk.getByRole("group", { name: "Company pages" }).isVisible()));
  await desk.getByRole("button", { name: "Show all brands" }).click();
  const ownBrandLinks = await desk.locator("header").getByRole("link", { name: /D-NEX|Apex/ }).count();
  check("brands panel lists our own brands (D-NEX and Apex)", ownBrandLinks >= 2, String(ownBrandLinks));
  await desk.keyboard.press("Escape");

  // Apex page: scent picker swaps the details
  await desk.goto(base + "/products/apex", { waitUntil: "networkidle" });
  await desk.getByRole("button", { name: /SCENT 2 NAME/ }).click();
  const shown = await desk.locator("#scents h3").first().textContent();
  check("Apex scent picker shows the chosen scent", shown.includes("SCENT 2"), shown);

  // Head tags on a pre-rendered page (what WhatsApp/Facebook/LinkedIn read)
  const html = await (await fetch(base + "/products/d-nex-vitamin-d3-k2")).text();
  const og = (p) => html.match(new RegExp(`property="${p}" content="([^"]+)"`))?.[1];
  check("D-NEX page has its own og:title", og("og:title")?.startsWith("D-NEX Vitamin D3"), og("og:title"));
  check("D-NEX page has its own og:image", og("og:image")?.endsWith("/og/d-nex.jpg"), og("og:image"));
  check("D-NEX page has Product structured data", html.includes('"@type":"Product"'));
  check("page HTML contains rendered content (not empty shell)", html.includes("Product details"));
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  check("sitemap lists 9 pages", (sitemap.match(/<loc>/g) || []).length === 9);
  const brandsRes = await fetch(base + "/brands", { redirect: "manual" });
  const brandsHtml = await brandsRes.text();
  check("/brands is its own page again (no redirect)", brandsRes.status === 200 && brandsHtml.includes("International brands"), String(brandsRes.status));
  check("Brands page lists every brand and D-NEX as text", ["COSRX", "LANEIGE", "Tocobo", "Dose &amp; Co", "D-NEX"].every((n) => brandsHtml.includes(n)));

  // Phone: menu, contact form
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const phone = await ctx.newPage();
  await phone.goto(base + "/", { waitUntil: "networkidle" });
  await phone.getByRole("button", { name: "Menu" }).tap();
  check("mobile menu opens", await phone.locator("#site-menu").isVisible());
  await phone.locator("#site-menu").getByRole("link", { name: "Contact" }).tap();
  await phone.waitForURL("**/contact");
  await phone.locator("#site-menu").waitFor({ state: "hidden", timeout: 3000 }).catch(() => {});
  check("mobile menu closes after navigating", !(await phone.locator("#site-menu").isVisible()));

  await phone.goto(base + "/contact?topic=apex-trade", { waitUntil: "networkidle" });
  check("Stock Apex pre-fills the contact form", (await phone.locator("#message").inputValue()).includes("stock Apex"));
  await phone.goto(base + "/contact?topic=d-nex", { waitUntil: "networkidle" });
  const msg = await phone.locator("#message").inputValue();
  check("D-NEX enquiry link pre-fills the message", msg.includes("D-NEX"));
  check("form subject follows the topic", (await phone.locator('input[name="subject"]').inputValue()).includes("D-NEX"));

  await phone.getByRole("button", { name: "Send message" }).tap();
  check("empty required fields block submission", await phone.locator("#name:invalid").count() === 1);

  let sent = null;
  await phone.route("https://api.web3forms.com/submit", async (route) => {
    sent = route.request().postData();
    await route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true,"message":"ok"}' });
  });
  await phone.fill("#name", "Test Person");
  await phone.fill("#email", "test@example.com");
  await phone.fill("#phone", "+94 77 123 4567");
  await phone.getByRole("button", { name: "Send message" }).tap();
  await phone.getByRole("status").waitFor();
  check("successful send shows confirmation", await phone.getByText("Message sent").isVisible());
  check("form posts access key, name and message", !!sent && sent.includes("access_key") && sent.includes("Test Person"));

  await phone.getByRole("button", { name: "Send another message" }).tap();
  await phone.unroute("https://api.web3forms.com/submit");
  await phone.route("https://api.web3forms.com/submit", (r) => r.fulfill({ status: 500, contentType: "application/json", body: '{"success":false}' }));
  await phone.fill("#name", "Test Person");
  await phone.fill("#email", "test@example.com");
  await phone.fill("#phone", "+94 77 123 4567");
  await phone.fill("#message", "Hello");
  await phone.getByRole("button", { name: "Send message" }).tap();
  await phone.getByRole("alert").waitFor();
  check("failed send shows an error with a fallback email", (await phone.getByRole("alert").textContent()).includes("@gmail.com"));
} finally {
  await browser.close();
  server.kill();
}
const failed = results.filter((r) => !r).length;
console.log(failed ? `\n${failed} check(s) failed` : "\nAll interaction checks passed");
process.exit(failed ? 1 : 0);
