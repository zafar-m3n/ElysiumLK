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
  await desk.getByRole("button", { name: /Ayub Khan/ }).hover();
  check("director popover shows on hover", await desk.getByRole("link", { name: "+94 743 115 383" }).first().isVisible());
  await desk.mouse.move(10, 600);
  await desk.getByRole("button", { name: /Raisul Haq/ }).focus();
  check("director popover shows on keyboard focus", await desk.getByRole("link", { name: "elysiumglobal.raisulhaq@gmail.com" }).first().isVisible());
  await desk.keyboard.press("Escape");
  await desk.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Brands" }).click();
  await desk.waitForURL("**/brands");
  await desk.waitForFunction(() => document.title.startsWith("Our Brands"), null, { timeout: 3000 }).catch(() => {});
  check("client-side navigation updates title", (await desk.title()).startsWith("Our Brands"), await desk.title());
  await desk.goto(base + "/products/d-nex-vitamin-d3-k2", { waitUntil: "networkidle" });
  const firstSrc = await desk.locator("main img").first().getAttribute("src");
  await desk.getByRole("button", { name: /Show photo 3/ }).click();
  const newSrc = await desk.locator("main img").first().getAttribute("src");
  check("D-NEX gallery switches photo", firstSrc !== newSrc);
  check("no hydration or runtime errors", errors.length === 0, errors.join(" | "));

  // Navbar: brands panel, and the bar slimming with an orange line on scroll
  await desk.goto(base + "/", { waitUntil: "networkidle" });
  await desk.getByRole("button", { name: "Show all brands" }).click();
  check("brands panel opens from the navbar", await desk.locator("header").getByRole("link", { name: "All brands" }).isVisible());
  await desk.keyboard.press("Escape");
  await desk.waitForTimeout(600);
  check("brands panel closes with Escape", !(await desk.locator("header").getByRole("link", { name: "All brands" }).isVisible()));
  const barAtTop = await desk.evaluate(() => document.querySelector("header").getBoundingClientRect().height);
  await desk.mouse.wheel(0, 600);
  await desk.waitForTimeout(900);
  const barScrolled = await desk.evaluate(() => document.querySelector("header").getBoundingClientRect().height);
  check("navbar slims down on scroll", barScrolled < barAtTop - 20, `${barAtTop} -> ${barScrolled}`);

  // Signature moment: the aperture opens the hero photo with scroll
  await desk.evaluate(() => window.scrollTo(0, 0));
  await desk.waitForTimeout(400);
  const p = () => desk.evaluate(() => Number(document.querySelector('[aria-label="Introduction"]').style.getPropertyValue("--p")));
  const p0 = await p();
  await desk.evaluate(() => {
    const s = document.querySelector('[aria-label="Introduction"]');
    window.scrollTo(0, s.offsetTop + (s.offsetHeight - innerHeight) * 0.4);
  });
  await desk.waitForTimeout(400);
  const p1 = await p();
  await desk.evaluate(() => {
    const s = document.querySelector('[aria-label="Introduction"]');
    window.scrollTo(0, s.offsetTop + s.offsetHeight);
  });
  await desk.waitForTimeout(400);
  const p2 = await p();
  check("aperture starts framed, opens part-way, then fully", p0 < 0.05 && p1 > 0.2 && p1 < 0.9 && p2 === 1, `${p0} / ${p1} / ${p2}`);
  const reduced = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await reduced.goto(base + "/", { waitUntil: "networkidle" });
  const rp = await reduced.evaluate(() => document.querySelector('[aria-label="Introduction"]').style.getPropertyValue("--p"));
  check("with reduced motion, the photo is shown fully open", rp === "1", rp);
  await reduced.close();

  // Head tags on a pre-rendered page (what WhatsApp/Facebook/LinkedIn read)
  const html = await (await fetch(base + "/products/d-nex-vitamin-d3-k2")).text();
  const og = (p) => html.match(new RegExp(`property="${p}" content="([^"]+)"`))?.[1];
  check("D-NEX page has its own og:title", og("og:title")?.startsWith("D-NEX Vitamin D3"), og("og:title"));
  check("D-NEX page has its own og:image", og("og:image")?.endsWith("/og/d-nex.jpg"), og("og:image"));
  check("D-NEX page has Product structured data", html.includes('"@type":"Product"'));
  check("page HTML contains rendered content (not empty shell)", html.includes("Product details"));
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  check("sitemap lists 8 pages", (sitemap.match(/<loc>/g) || []).length === 8);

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
