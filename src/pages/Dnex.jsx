import { useState } from "react";
import { Link } from "react-router-dom";
import { Bone, HeartPulse, Pill } from "lucide-react";
import { Honeycomb } from "@/components/Honeycomb";
import { dnex } from "@/data/content";
import lifestyle from "@/assets/dnex-vitamin-d3-k2-lifestyle.webp";
import boxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";
import bottle from "@/assets/dnex-vitamin-d3-k2-bottle.webp";

const gallery = [
  { src: lifestyle, alt: "D-NEX Vitamin D3 and K2 box and bottle on a sunlit table with capsules" },
  { src: boxBottle, alt: "D-NEX Vitamin D3 and K2 box and bottle" },
  { src: bottle, alt: "D-NEX Vitamin D3 and K2 bottle, 120 capsules" },
];

// Gallery: the chosen photo in a large hexagon, with the other photos as small hexagons beside it.
function Gallery() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-[1fr_5.5rem] items-center gap-4 sm:grid-cols-[1fr_7rem]">
      <div className="hex bg-orange p-[2.5%]">
        <div className="hex aspect-[1/1.1547] overflow-hidden bg-mist">
          <img
            key={active}
            src={gallery[active].src}
            alt={gallery[active].alt}
            width="1122"
            height="1402"
            fetchPriority="high"
            className="h-full w-full object-cover motion-safe:animate-[rise_0.8s_var(--ease-out)]"
          />
        </div>
      </div>
      <div className="grid gap-2" role="group" aria-label="Product photos">
        {gallery.map((g, i) => (
          <button
            key={g.alt}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            aria-label={`Show photo ${i + 1}: ${g.alt}`}
            className={`hex p-[5%] transition-colors ${active === i ? "bg-ember" : "bg-line hover:bg-amber"}`}
          >
            <span className="hex block aspect-[1/1.1547] overflow-hidden">
              <img src={g.src} alt="" width="1122" height="1402" loading="lazy" className="h-full w-full object-cover" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Dnex() {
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
            <Link to="/#brands" className="hover:text-ink">
              Brands
            </Link>
            <span aria-hidden className="ml-2">
              /
            </span>
          </li>
          <li aria-current="page" className="text-ink">
            D-NEX Vitamin D3 &amp; K2
          </li>
        </ol>
      </nav>

      <section className="relative overflow-hidden">
        <div aria-hidden className="iso-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
        <div className="container-x grid items-center gap-14 pb-20 pt-8 lg:grid-cols-12 lg:pb-28">
          <div className="hero-rise lg:col-span-6 lg:order-2">
            <h1 className="text-[clamp(3rem,1.6rem+4.6vw,6rem)] leading-[0.98] text-ink">D-NEX Vitamin D3 &amp; K2</h1>
            <p className="mt-3 font-semibold text-orange-ink">Elysium's own brand</p>
            <p className="mt-6 max-w-[48ch] text-lead text-ink-soft">
              A daily dietary supplement that pairs Vitamin D3 with Vitamin K2. Formulated to support bone health, with
              added cardiovascular support, in an easy one-capsule format.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact?topic=d-nex" className="btn btn-primary">
                Enquire about D-NEX
              </Link>
              <Link to="/contact?topic=d-nex-trade" className="btn btn-secondary">
                Stock it in your pharmacy
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-lg lg:order-1 lg:col-span-6 lg:max-w-none">
            <Gallery />
          </div>
        </div>
      </section>

      {/* The three figures as hexagons, interlocked on the orange band. */}
      <section className="on-ember facet-top bg-ember pt-16 text-white md:pt-24">
        <div className="container-x pb-20 md:pb-28">
          <h2 className="text-center text-title">In every capsule</h2>
          <dl className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-0">
            {[
              ["1,000", "IU Vitamin D3"],
              ["45", "mcg Vitamin K2"],
              ["120", "capsules per bottle"],
            ].map(([v, label], i) => (
              <div
                key={label}
                className={`hex grid aspect-[1/1.1547] w-52 place-items-center bg-white p-6 text-center text-ink sm:w-60 ${
                  i === 1 ? "sm:-mx-3 sm:mt-40" : ""
                }`}
              >
                <div className="flex flex-col-reverse">
                  <dt className="mt-1 text-ink-soft">{label}</dt>
                  <dd className="tabular text-5xl font-semibold text-orange-ink sm:text-6xl">{v}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="defer-render bg-mist">
        <div className="container-x py-24 md:py-32">
          <h2 className="mx-auto max-w-[18ch] text-center text-title text-ink">Made for a simple daily routine</h2>
          <Honeycomb
            className="mt-16"
            items={dnex.benefits.map((b, i) => {
              const Icon = [Bone, HeartPulse, Pill][i];
              return { ...b, icon: <Icon aria-hidden size={30} strokeWidth={1.5} className="text-orange-ink" /> };
            })}
          />
        </div>
      </section>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-title text-ink">Product details</h2>
            <p className="mt-6 max-w-[44ch] text-lg text-ink-soft">
              D-NEX Vitamin D3 &amp; K2 is available in Sri Lanka through Elysium. Contact us to order, or to stock it in
              your pharmacy or clinic.
            </p>
            <Link to="/contact?topic=d-nex" className="btn btn-primary mt-9">
              Contact us about D-NEX
            </Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="grid gap-3 sm:grid-cols-2">
              {dnex.specs.map(([k, v]) => (
                <div key={k} className="rounded-xl bg-mist px-5 py-4">
                  <dt className="meta">{k}</dt>
                  <dd className="mt-1 font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="meta mt-6 max-w-[60ch]">
              Food supplements should not replace a varied, balanced diet. If you are pregnant, breastfeeding, taking
              medication (especially blood thinners) or under medical supervision, ask your doctor or pharmacist before
              use.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
