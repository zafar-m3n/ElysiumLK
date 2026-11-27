# Elysium Global Holding website

React 19 + Vite + Tailwind CSS v4, with React Router. Every page is pre-rendered to static HTML at build time, so search engines and link previews (WhatsApp, Facebook, LinkedIn, X, iMessage) see each page's own title, description and image.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Optimise images, build, and pre-render every page into `dist/` |
| `npm run preview` | Serve `dist/` locally the way Vercel does (http://localhost:4173) |
| `npm test` | Playwright: every page at phone, tablet, laptop and wide sizes (status, errors, overflow, images, SEO tags); screenshots go to `screenshots/` |
| `node scripts/check-interactions.mjs` | Playwright: menus, popovers, gallery and contact form (the form send is mocked) |
| `npm run lint` | ESLint |

## Where things live

- `src/data/site.js`: company details, directors' contacts, office address, navigation
- `src/data/content.js`: brands, story, services, divisions, D-NEX product copy
- `src/data/seo.js`: each page's title, description, preview image and structured data
- `src/pages/`: one file per page; `src/components/`: header, footer and shared blocks
- `src/index.css`: design tokens (colours, type, spacing) and base styles

## Own brands

Each own brand is built the same way: an entry in `ownBrands` and a facts object in `src/data/content.js`, a page in `src/pages/`, a route in `src/App.jsx` and an entry in `src/data/seo.js`.

**Apex** (`/products/apex`) is a template waiting for the real product details. Every value to replace is written in square brackets, e.g. `[SCENT 1 NAME]`. Search the code for `[` or `PLACEHOLDER` to find them all. They're in:
- `src/data/content.js`: the Apex `ownBrands` entry and the `apex` object (scents, notes, benefits, how to use, FAQs, specs)
- `src/pages/Apex.jsx`: the slogan, introduction and gallery heading
- `src/data/seo.js`: title, description and scent names
- `src/assets/apex/*-placeholder.svg`: the stand-in photos. The comment in each file gives the photo size needed.

## Images

Originals live in `src/assets/images/` (e.g. `home-hero.webp`). `scripts/images.mjs` creates the responsive sizes in `public/img/` and the 1200×630 link-preview images in `public/og/`. It skips files that already exist; to replace a photo, overwrite the original and run `node scripts/images.mjs --force`.

## Deployment (Vercel)

- `vercel.json` serves clean URLs (`/about` → `about.html`) and the custom 404 page.
- Canonical URLs point to `https://elysium.lk` (override with `CANONICAL_URL`).
- Link-preview image URLs use Vercel's production domain on production builds and the deployment URL on preview builds (override with `SITE_URL`). Preview builds are marked `noindex`.
- The contact form needs `VITE_CONTACT_ACCESS_KEY` (Web3Forms) set in the Vercel project's environment variables.
