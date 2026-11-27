import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { apex } from "@/data/content";
import logoLight from "@/assets/apex/apex-logo-light.svg";

/*
  Apex: Elysium's men's grooming brand, built like the D-NEX page. The page's
  own wording below and the facts in `apex` (src/data/content.js) contain
  "[...]" PLACEHOLDERS to be replaced with the real details before launch.

  The page sits inside the Elysium site (same navbar, footer, type) but uses
  the Apex colours: charcoal grounds with the lime of the Apex logo, and the
  logo's diagonal slash as the section cut.
*/

const LIME = apex.colours.lime;

// The lime slash from the logo, drawn across a section.
function Slash({ className = "" }) {
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden className={`pointer-events-none absolute ${className}`}>
      <polygon points="0,30 100,4 100,9 0,36" fill={LIME} />
    </svg>
  );
}

// The product in a hexagon with a lime rim (the site's hexagon frame, in Apex colours).
function ProductHex({ src, alt, priority = false }) {
  return (
    <div className="hex p-[2.5%]" style={{ background: LIME }}>
      <div className="hex aspect-[1/1.1547] overflow-hidden bg-[#24272c]">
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
function NotesPyramid({ notes, colour }) {
  const tiers = [
    ["Top notes", notes.top, "w-[56%]"],
    ["Heart notes", notes.heart, "w-[78%]"],
    ["Base notes", notes.base, "w-full"],
  ];
  return (
    <ol className="grid justify-items-center gap-2" aria-label="Fragrance notes">
      {tiers.map(([label, list, width]) => (
        <li
          key={label}
          className={`${width} rounded-lg px-4 py-3 text-center ring-1 ring-white/15`}
          style={{ background: `color-mix(in oklab, ${colour} 14%, #24272c)` }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: colour }}>
            {label}
          </p>
          <p className="mt-1 text-white">{list.join(", ")}</p>
        </li>
      ))}
    </ol>
  );
}

function Scents() {
  const [active, setActive] = useState(0);
  const scent = apex.scents[active];
  return (
    <section id="scents" aria-labelledby="scents-title" className="scroll-mt-20 bg-[#1a1c20] text-white">
      <div className="container-x py-24 md:py-32">
        <h2 id="scents-title" className="max-w-[16ch] text-title">
          Choose your scent
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg text-white/80">[One line inviting visitors to pick the scent that suits them.]</p>

        <div className="mt-12 grid gap-3 sm:grid-cols-3" role="group" aria-label="Apex scents">
          {apex.scents.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className="relative overflow-hidden rounded-2xl bg-[#24272c] p-6 text-left ring-1 ring-white/10 transition-[box-shadow,transform] hover:-translate-y-0.5 aria-pressed:ring-2"
              style={{ "--tw-ring-color": active === i ? s.colour : undefined }}
            >
              <span aria-hidden className="absolute inset-y-0 left-0 w-1.5" style={{ background: s.colour }} />
              <span className="block text-2xl font-semibold">{s.name}</span>
              <span className="mt-1 block text-white/75">{s.personality}</span>
            </button>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-12" aria-live="polite">
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <ProductHex src={scent.image} alt={`Apex ${scent.name}`} />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight" style={{ color: scent.colour }}>
              {scent.name}
            </h3>
            <p className="mt-4 text-lg text-white/85">{scent.description}</p>
            <div className="mt-8">
              <NotesPyramid notes={scent.notes} colour={scent.colour} />
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {apex.benefits.map((b) => (
                <li key={b} className="rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/15">
                  {b}
                </li>
              ))}
              <li className="rounded-full px-4 py-2 text-sm font-semibold text-[#1a1c20]" style={{ background: LIME }}>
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

      {/* Hero: charcoal, the lime slash, the logo and the product. */}
      <section className="relative mt-6 overflow-hidden bg-[#1a1c20] text-white">
        <Slash className="inset-x-0 bottom-[12%] h-[42%] w-full opacity-90" />
        <div className="container-x relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-12">
          <div className="hero-rise lg:col-span-6">
            <img src={logoLight} alt="Apex" width="344" height="406" className="h-28 w-auto sm:h-36" />
            <h1 className="mt-8 text-[clamp(2.6rem,1.4rem+4vw,5rem)] leading-[1.02]">
              <span className="sr-only">Apex </span>[TWO-LINE SLOGAN, line one]
              <span className="block" style={{ color: LIME }}>
                [line two]
              </span>
            </h1>
            <p className="mt-6 max-w-[48ch] text-lg text-white/85">
              [Short introduction: Apex is Elysium's [PRODUCT LINE] for men, made for Sri Lanka. One or two sentences.]
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#scents" className="btn font-semibold text-[#1a1c20]" style={{ background: LIME }}>
                Find your scent
              </a>
              <Link to="/contact?topic=apex-trade" className="btn border-[1.5px] border-white text-white hover:bg-white hover:text-[#1a1c20]">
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
      <section className="bg-mist">
        <div className="container-x py-24 md:py-32">
          <h2 className="mx-auto max-w-[16ch] text-center text-title text-ink">How to use</h2>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {apex.howToUse.map((step, i) => (
              <li key={i} className="rounded-2xl bg-white p-7 ring-1 ring-line">
                <span
                  className="hex grid h-14 w-12 place-items-center text-lg font-semibold text-[#1a1c20]"
                  style={{ background: LIME }}
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl text-ink">{step.title}</h3>
                <p className="mt-2 text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery: three photos, the middle one dropped like a honeycomb cell. */}
      <section className="defer-render container-x py-24 md:py-32">
        <h2 className="max-w-[16ch] text-title text-ink">[Gallery heading, e.g. Made for every move]</h2>
        <ul className="mt-14 grid gap-4 sm:grid-cols-3">
          {apex.gallery.map((g, i) => (
            <li key={i} className={`overflow-hidden rounded-2xl ${i === 1 ? "sm:mt-16" : ""}`}>
              <img src={g.src} alt={g.alt} width="1200" height="800" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* Ingredients, details and FAQs */}
      <section className="defer-render bg-mist">
        <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-title text-ink">Product details</h2>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {apex.specs.map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white px-5 py-4 ring-1 ring-line">
                  <dt className="meta">{k}</dt>
                  <dd className="mt-1 font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {apex.claims.map((c) => (
                <li key={c} className="rounded-full bg-white px-4 py-2 text-sm text-ink ring-1 ring-line">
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
                    <Plus aria-hidden size={20} className="shrink-0 text-orange-ink transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Where to get Apex */}
      <section className="relative overflow-hidden bg-[#1a1c20] text-white">
        <Slash className="inset-x-0 top-[8%] h-[60%] w-full opacity-20" />
        <div className="container-x relative grid gap-10 py-24 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-title">Where to get Apex</h2>
            <p className="mt-5 max-w-[50ch] text-lg text-white/85">
              Apex is available in Sri Lanka through Elysium. Contact us to order, or to stock Apex in your shop or pharmacy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link to="/contact?topic=apex" className="btn font-semibold text-[#1a1c20]" style={{ background: LIME }}>
              Order Apex
            </Link>
            <Link to="/contact?topic=apex-trade" className="btn border-[1.5px] border-white text-white hover:bg-white hover:text-[#1a1c20]">
              Stock Apex
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
