// Serves the production build locally the way Vercel does (clean URLs, 404.html).
//   npm run build && npm run preview    ->  http://localhost:4173

import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".json": "application/json",
};

function resolve(pathname) {
  const p = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, "");
  const candidates = [p, `${p}.html`, join(p, "index.html")];
  if (p === "") candidates.unshift("index.html");
  for (const c of candidates) {
    const f = join(dist, c);
    if (f.startsWith(dist) && existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
}

createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (pathname.length > 1 && pathname.endsWith("/")) {
    res.writeHead(308, { Location: pathname.slice(0, -1) });
    return res.end();
  }
  if (pathname === "/brands") {
    res.writeHead(308, { Location: "/#brands" });
    return res.end();
  }
  const file = resolve(pathname);
  if (!file) {
    res.writeHead(404, { "Content-Type": types[".html"] });
    return res.end(readFileSync(join(dist, "404.html")));
  }
  const type = types[extname(file)] || "application/octet-stream";
  const body = readFileSync(file);
  // Compress text like Vercel does, so local performance tests are realistic.
  if (/text|javascript|json|xml|svg/.test(type) && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
    res.writeHead(200, { "Content-Type": type, "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
    return res.end(gzipSync(body));
  }
  res.writeHead(200, { "Content-Type": type });
  res.end(body);
}).listen(port, () => console.log(`Serving dist on http://localhost:${port}`));
