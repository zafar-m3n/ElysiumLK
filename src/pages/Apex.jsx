import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { apex } from "@/data/content";
import logo from "@/assets/apex/apex-logo.svg";

/*
  Apex: Elysium's men's grooming brand, built like the D-NEX page. The page's
  own wording below and the facts in `apex` (src/data/content.js) contain
  "[...]" PLACEHOLDERS to be replaced with the real details before launch.

  The page uses the site's light Facets style (white and mist sections,
  hexagon frames, angled section tops), with the Apex logo's lime taking the
  place of Elysium orange as the accent.
*/

const { lime: LIME, limeInk: LIME_INK, limeWash: LIME_WASH } = apex.colours;

// Lime buttons, the Apex counterpart of the site's orange primary button.
const btnLime = "btn text-ink shadow-[inset_0_-3px_0_rgba(26,28,32,0.18)] hover:brightness-95";

// The product in a hexagon with a lime rim (the site's hexagon frame, in Apex lime).
function ProductHex({ src, alt, priority = false }) {
  return (
    <div className="hex p-[2.5%]" style={{ background: LIME }}>
      <div className="hex aspect-[1/1.1547] overflow-hidden bg-mist">
        <img
          src={src}
          alt={alt}
          width="800"
          height="1000"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

// Top, heart and base notes as a three-level pyramid.
function NotesPyramid({ notes }) {
  const tiers = [
    ["Top notes", notes.top, "w-[56%]"],
    ["Heart notes", notes.heart, "w-[78%]"],
    ["Base notes", notes.base, "w-full"],
  ];
  return (
    <ol className="grid justify-items-center gap-2" aria-label="Fragrance notes">
      {tiers.map(([label, list, width], i) => (
        <li
          key={label}
          className={`${width} rounded-lg px-4 py-3 text-center`}
          style={{ background: i === 2 ? LIME : LIME_WASH }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: i === 2 ? "#1a1c20" : LIME_INK }}>
            {label}
          </p>
          <p className="mt-1 text-ink">{list.join(", ")}</p>
        </li>
      ))}
    </ol>
  );
}

function Scents() {
  const [active, setActive] = useState(0);
  const scent = apex.scents[active];
  return (
    <section id="scents" aria-labelledby="scents-title" className="scroll-mt-20 bg-mist">
      <div className="container-x py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="scents-title" className="max-w-[16ch] text-title text-ink lg:col-span-6">
            Choose your scent
          </h2>
          <p className="text-lg text-ink-soft lg:col-span-5 lg:col-start-8">
            [One line inviting visitors to pick the scent that suits them.]
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-3" role="group" aria-label="Apex scents">
          {apex.scents.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className="relative overflow-hidden rounded-2xl bg-white p-6 text-left ring-1 ring-line transition-[box-shadow,transform] hover:-translate-y-0.5 aria-pressed:ring-2"
              style={{ "--tw-ring-color": active === i ? LIME : undefined }}
            >
              <span aria-hidden className="absolute inset-y-0 left-0 w-1.5" style={{ background: s.colour }} />
              <span className="block text-2xl font-semibold text-ink">{s.name}</span>
              <span className="mt-1 block text-ink-soft">{s.personality}</span>
            </button>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-12" aria-live="polite">
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <ProductHex src={scent.image} alt={`Apex ${scent.name}`} />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight text-ink">{scent.name}</h3>
            <p className="mt-4 text-lg text-ink-soft">{scent.description}</p>
            <div className="mt-8">
              <NotesPyramid notes={scent.notes} />
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {apex.benefits.map((b) => (
                <li key={b} className="rounded-full bg-white px-4 py-2 text-sm text-ink ring-1 ring-line">
                  {b}
                </li>
              ))}
              <li className="rounded-full px-4 py-2 text-sm font-semibold text-ink" style={{ background: LIME }}>
                {apex.size}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Apex() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x meta pt-6">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link to="/" className="hover:text-ink">
              Home
            </Link>
            <span aria-hidden className="ml-2">
              /
            </span>
          </li>
          <li>
            <Link to="/brands" className="hover:text-ink">
              Brands
            </Link>
            <span aria-hidden className="ml-2">
              /
            </span>
          </li>
          <li aria-current="page" className="text-ink">
            Apex
          </li>
        </ol>
      </nav>

      {/* Hero: the site's page opening, with the logo, a lime band and the product hexagon. */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="iso-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_90%)]" />
        <svg
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-[14%] -z-10 h-[38%] w-full"
        >
          <polygon points="0,30 100,6 100,11 0,36" fill={LIME} />
        </svg>
        <div className="container-x grid items-center gap-14 pb-20 pt-8 lg:grid-cols-12 lg:pb-28">
          <div className="hero-rise lg:col-span-6">
            <img src={logo} alt="Apex" width="344" height="406" className="h-28 w-auto sm:h-36" />
            <h1 className="mt-8 text-[clamp(2.6rem,1.4rem+4vw,5rem)] leading-[1.02] text-ink">
              <span className="sr-only">Apex </span>[TWO-LINE SLOGAN, line one]
              <span className="block" style={{ color: LIME_INK }}>
                [line two]
              </span>
            </h1>
            <p className="mt-6 max-w-[48ch] text-lead text-ink-soft">
              [Short introduction: Apex is Elysium's [PRODUCT LINE] for men, made for Sri Lanka. One or two sentences.]
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#scents" className={btnLime} style={{ background: LIME }}>
                Find your scent
              </a>
              <Link to="/contact?topic=apex-trade" className="btn btn-secondary">
                Stock Apex
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8 lg:max-w-none">
            <ProductHex src={apex.scents[0].image} alt="[Apex product photo: describe it]" priority />
          </div>
        </div>
      </section>

      <Scents />

      {/* How to use */}
      <section className="container-x py-24 md:py-32">
        <h2 className="mx-auto max-w-[16ch] text-center text-title text-ink">How to use</h2>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {apex.howToUse.map((step, i) => (
            <li key={i} className="rounded-2xl bg-mist p-7">
              <span className="hex grid h-14 w-12 place-items-center text-lg font-semibold text-ink" style={{ background: LIME }}>
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl text-ink">{step.title}</h3>
              <p className="mt-2 text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Gallery: three photos, the middle one dropped like a honeycomb cell. */}
      <section className="defer-render bg-mist">
        <div className="container-x py-24 md:py-32">
          <h2 className="max-w-[16ch] text-title text-ink">[Gallery heading, e.g. Made for every move]</h2>
          <ul className="mt-14 grid gap-4 sm:grid-cols-3">
            {apex.gallery.map((g, i) => (
              <li key={i} className={`overflow-hidden rounded-2xl ${i === 1 ? "sm:mt-16" : ""}`}>
                <img src={g.src} alt={g.alt} width="1200" height="800" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Product details, ingredients and FAQs */}
      <section className="defer-render container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-title text-ink">Product details</h2>
          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {apex.specs.map(([k, v]) => (
              <div key={k} className="rounded-xl bg-mist px-5 py-4">
                <dt className="meta">{k}</dt>
                <dd className="mt-1 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2">
            {apex.claims.map((c) => (
              <li key={c} className="rounded-full px-4 py-2 text-sm text-ink" style={{ background: LIME_WASH }}>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-title text-ink">Questions</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {[{ q: "Ingredients", a: apex.ingredients }, ...apex.faqs].map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ink">
                  {f.q}
                  <Plus
                    aria-hidden
                    size={20}
                    className="shrink-0 transition-transform duration-300 group-open:rotate-45"
                    style={{ color: LIME_INK }}
                  />
                </summary>
                <p className="mt-3 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Where to get Apex: the site's angled section, in Apex lime. */}
      <section className="facet-top pt-16 md:pt-24" style={{ background: LIME }}>
        <div className="container-x grid gap-10 pb-20 md:pb-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-title text-ink">Where to get Apex</h2>
            <p className="mt-5 max-w-[50ch] text-lg text-ink">
              Apex is available in Sri Lanka through Elysium. Contact us to order, or to stock Apex in your shop or pharmacy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link to="/contact?topic=apex" className="btn bg-ink text-white hover:bg-ink-soft">
              Order Apex
            </Link>
            <Link to="/contact?topic=apex-trade" className="btn btn-secondary">
              Stock Apex
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
