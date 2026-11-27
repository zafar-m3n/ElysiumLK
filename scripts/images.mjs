// Generates optimised, responsive images and per-page link-preview (Open Graph)
// images from the originals in src/assets. Skips files that already exist, so
// it is cheap to run on every build. Delete public/img or public/og to rebuild.
//
//   node scripts/images.mjs          # generate missing files
//   node scripts/images.mjs --force  # regenerate everything

import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = (p) => join(root, "src/assets", p);
const out = (p) => join(root, "public", p);
const force = process.argv.includes("--force");

mkdirSync(out("img"), { recursive: true });
mkdirSync(out("og"), { recursive: true });

// Photos used on the site, rendered at these widths (see src/components/Picture.jsx).
export const WIDTHS = [640, 1024, 1600, 2400];
const photos = ["home-hero", "operations", "texture-band", "colombo", "kbeauty-products", "global-trade"];

// Link-preview images: 1200x630, cropped from a photo, with the logo on a white strip.
const og = [
  { name: "home", from: "images/home-hero.webp", position: "left" },
  { name: "brands", from: "images/kbeauty-products.webp", position: "centre" },
  { name: "d-nex", from: "dnex-vitamin-d3-k2-lifestyle.webp", position: "centre" },
  { name: "services", from: "images/operations.webp", position: "centre" },
  { name: "cosrx", from: "images/operations.webp", position: "top" },
  { name: "divisions", from: "images/global-trade.webp", position: "centre" },
  { name: "about", from: "images/colombo.webp", position: "right" },
  { name: "contact", from: "images/texture-band.webp", position: "centre" },
];

let made = 0;
async function write(target, pipeline) {
  if (!force && existsSync(target)) return;
  await pipeline.toFile(target);
  made++;
}

for (const name of photos) {
  const input = src(`images/${name}.webp`);
  const { width } = await sharp(input).metadata();
  for (const w of WIDTHS) {
    if (w > width && w !== WIDTHS[0]) continue;
    await write(
      out(`img/${name}-${w}.webp`),
      sharp(input).resize({ width: Math.min(w, width) }).webp({ quality: 76, effort: 5 }),
    );
  }
}

// Logos: header (dark on light) and footer (light on dark), plus a PNG for structured data.
for (const w of [240, 480]) {
  await write(out(`img/logo-${w}.webp`), sharp(src("logo.png")).trim().resize({ width: w }).webp({ quality: 90 }));
  await write(
    out(`img/logo-light-${w}.webp`),
    sharp(src("logo-trans.png")).trim().resize({ width: w }).webp({ quality: 90 }),
  );
}
await write(out("img/logo-640.png"), sharp(src("logo.png")).trim().resize({ width: 640 }).png({ compressionLevel: 9 }));

// D-NEX product images as JPEG for search engines' product results.
for (const [file, name] of [
  ["dnex-vitamin-d3-k2-lifestyle.webp", "dnex-lifestyle"],
  ["dnex-vitamin-d3-k2-box-bottle.webp", "dnex-box-bottle"],
  ["dnex-vitamin-d3-k2-bottle.webp", "dnex-bottle"],
]) {
  await write(out(`img/${name}.jpg`), sharp(src(file)).jpeg({ quality: 82, mozjpeg: true }));
}

// Link-preview images.
const W = 1200;
const H = 630;
const STRIP = 96;
const logo = await sharp(src("logo.png")).trim().resize({ height: 56 }).png().toBuffer();
const logoMeta = await sharp(logo).metadata();

for (const item of og) {
  const target = out(`og/${item.name}.jpg`);
  if (!force && existsSync(target)) continue;
  const photo = await sharp(src(item.from))
    .resize({ width: W, height: H - STRIP, fit: "cover", position: item.position === "centre" ? "centre" : item.position })
    .toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
    .composite([
      { input: photo, top: 0, left: 0 },
      { input: logo, top: H - STRIP + Math.round((STRIP - logoMeta.height) / 2), left: 48 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(target);
  made++;
}

// Apex link preview: the logo on white with the lime band (the page's light style).
{
  const target = out("og/apex.jpg");
  if (force || !existsSync(target)) {
    const logo = await sharp(src("apex/apex-logo.svg"), { density: 300 }).resize({ height: 430 }).png().toBuffer();
    const band = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><polygon points="0,470 ${W},230 ${W},262 0,510" fill="#b2d569"/></svg>`,
    );
    await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
      .composite([{ input: band }, { input: logo, top: 100, left: Math.round((W - 365) / 2) }])
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(target);
    made++;
  }
}

console.log(`images: ${made} file(s) written`);
