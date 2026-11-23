// Pre-renders every page to static HTML with its own <head>: title, description,
// canonical URL, Open Graph / Twitter link-preview tags and structured data.
// Also writes sitemap.xml and robots.txt.
//
// Base URL for link previews (og:image must be an absolute URL):
//   SITE_URL env var, if set
//   else on Vercel production: the project's production domain (elysium.lk once connected)
//   else on Vercel preview deployments: that deployment's URL
//   else https://elysium.lk
// Canonical URLs always point at CANONICAL_URL (default https://elysium.lk).

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrEntry = join(root, "dist-ssr", "entry-server.js");

const { render, routes, notFound, structuredData } = await import(pathToFileURL(ssrEntry).href);

const env = process.env;
const withProtocol = (host) => (host.startsWith("http") ? host : `https://${host}`);
const trim = (url) => url.replace(/\/+$/, "");

const CANONICAL = trim(env.CANONICAL_URL || "https://elysium.lk");
const SITE = trim(
  env.SITE_URL ||
    (env.VERCEL_ENV === "production" && env.VERCEL_PROJECT_PRODUCTION_URL
      ? withProtocol(env.VERCEL_PROJECT_PRODUCTION_URL)
      : env.VERCEL_URL
        ? withProtocol(env.VERCEL_URL)
        : CANONICAL),
);
const isPreview = env.VERCEL_ENV === "preview";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function head(route) {
  const pageUrl = `${CANONICAL}${route.path === "/" ? "/" : route.path}`;
  const shareUrl = `${SITE}${route.path === "/" ? "/" : route.path}`;
  const image = `${SITE}${route.image}`;
  const robots = route.noindex || isPreview ? "noindex, nofollow" : "index, follow, max-image-preview:large";
  const jsonLd = route.noindex ? null : structuredData(route, CANONICAL);

  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.keywords && `<meta name="keywords" content="${esc(route.keywords)}" />`,
    `<meta name="robots" content="${robots}" />`,
    !route.noindex && `<link rel="canonical" href="${esc(pageUrl)}" />`,
    `<meta property="og:type" content="${route.ogType || "website"}" />`,
    `<meta property="og:site_name" content="Elysium Global Holding" />`,
    `<meta property="og:locale" content="en_LK" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${esc(shareUrl)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:secure_url" content="${esc(image)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    route.imageAlt && `<meta property="og:image:alt" content="${esc(route.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    route.imageAlt && `<meta name="twitter:image:alt" content="${esc(route.imageAlt)}" />`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo:start-->") || !template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html is missing the prerender placeholders");
}

function page(route, url) {
  return template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head(route))
    .replace("<!--app-html-->", render(url));
}

// Clean URLs: /about is served from about.html (see vercel.json "cleanUrls").
for (const route of routes) {
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page(route, route.path));
  console.log(`prerendered ${route.path} -> ${file}`);
}
writeFileSync(join(dist, "404.html"), page(notFound, "/404"));
console.log("prerendered 404.html");

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const imageFor = {
  "/": ["/og/home.jpg"],
  "/products/d-nex-vitamin-d3-k2": ["/img/dnex-lifestyle.jpg", "/img/dnex-box-bottle.jpg", "/img/dnex-bottle.jpg"],
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map((r) => {
    const imgs = (imageFor[r.path] || [r.image])
      .map((i) => `    <image:image><image:loc>${CANONICAL}${i}</image:loc></image:image>`)
      .join("\n");
    return `  <url>
    <loc>${CANONICAL}${r.path === "/" ? "/" : r.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.priority}</priority>
${imgs}
  </url>`;
  })
  .join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
writeFileSync(
  join(dist, "robots.txt"),
  isPreview ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${CANONICAL}/sitemap.xml\n`,
);
console.log(`sitemap + robots written (canonical ${CANONICAL}, previews from ${SITE})`);

rmSync(join(root, "dist-ssr"), { recursive: true, force: true });
