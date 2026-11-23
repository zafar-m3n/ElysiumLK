import { useState } from "react";
import { Link } from "react-router-dom";
import { DocHead } from "@/components/Blocks";
import { dnex } from "@/data/content";
import lifestyle from "@/assets/dnex-vitamin-d3-k2-lifestyle.webp";
import boxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";
import bottle from "@/assets/dnex-vitamin-d3-k2-bottle.webp";

const gallery = [
  { src: lifestyle, alt: "D-NEX Vitamin D3 and K2 box and bottle on a sunlit table with capsules" },
  { src: boxBottle, alt: "D-NEX Vitamin D3 and K2 box and bottle" },
  { src: bottle, alt: "D-NEX Vitamin D3 and K2 bottle, 120 capsules" },
];

function Gallery() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="sheet overflow-hidden">
        <img
          src={gallery[active].src}
          alt={gallery[active].alt}
          width="1122"
          height="1402"
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3" role="group" aria-label="Product photos">
        {gallery.map((g, i) => (
          <button
            key={g.alt}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            aria-label={`Show photo ${i + 1}: ${g.alt}`}
            className="overflow-hidden outline-offset-2 ring-1 ring-rule transition-shadow aria-pressed:ring-2 aria-pressed:ring-stamp-ink"
          >
            <img src={g.src} alt="" width="1122" height="1402" loading="lazy" className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

// Supplement facts panel, set like the label on the bottle.
function FactsPanel() {
  return (
    <div className="sheet p-5 sm:p-7">
      <p className="font-cond text-4xl font-semibold leading-none tracking-wide text-ink sm:text-5xl">Supplement Facts</p>
      <div className="mt-3 border-b-[10px] border-ink pb-2">
        <p className="text-ink">Serving size: 1 capsule</p>
        <p className="text-ink">Servings per container: 120</p>
      </div>
      <div className="flex justify-between border-b-[4px] border-ink py-2 font-cond text-lg font-semibold text-ink">
        <span>Amount per serving</span>
      </div>
      <dl className="tabular">
        {[
          ["Vitamin D3", "1,000 IU"],
          ["Vitamin K2", "45 mcg"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between border-b border-ink py-3">
            <dt className="text-lg font-semibold text-ink">{k}</dt>
            <dd className="field-value">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-mute">
        Non-GMO dietary supplement. Brand owner: Elysium Global Holding, Colombo, Sri Lanka.
      </p>
    </div>
  );
}

export default function Dnex() {
  return (
    <>
      <div className="container-x pt-8 sm:pt-10">
        <DocHead title="Dispensary label" refText="D-NEX / Vitamin D3 & K2" />
        <nav aria-label="Breadcrumb" className="field-label pt-4">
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
              D-NEX Vitamin D3 &amp; K2
            </li>
          </ol>
        </nav>
      </div>

      <section className="container-x grid gap-12 pb-20 pt-10 lg:grid-cols-12 lg:pb-28">
        <div className="lg:col-span-6">
          <Gallery />
        </div>
        <div className="relative lg:col-span-5 lg:col-start-8">
          <h1 className="font-display text-[clamp(3rem,1.8rem+4vw,5.75rem)] leading-[0.96] text-ink">
            <span className="block">D-NEX</span> Vitamin D3 &amp; K2
          </h1>
          <p className="mt-4 text-mute">By Elysium Global Holding</p>

          <dl className="mt-8 grid grid-cols-3 border-y-[1.5px] border-ink">
            {[
              ["Vitamin D3", "1,000 IU"],
              ["Vitamin K2", "45 mcg"],
              ["Capsules", "120"],
            ].map(([k, v], i) => (
              <div key={k} className={`py-4 ${i ? "border-l border-rule pl-4" : ""}`}>
                <dt className="field-label">{k}</dt>
                <dd className="font-cond tabular mt-1 text-3xl font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-7 text-ink-soft">
            A daily dietary supplement that pairs Vitamin D3 with Vitamin K2. Formulated to support bone health, with
            added cardiovascular support, in an easy one-capsule format.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact?topic=d-nex" className="btn btn-primary">
              Enquire about D-NEX
            </Link>
            <Link to="/contact?topic=d-nex-trade" className="btn btn-secondary">
              Stock it in your pharmacy
            </Link>
          </div>

          <ul className="mt-12 border-t-[1.5px] border-ink">
            {dnex.benefits.map((b) => (
              <li key={b.title} className="border-b border-rule py-5">
                <h2 className="font-cond text-2xl font-semibold text-ink">{b.title}</h2>
                <p className="mt-1 text-ink-soft">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-carbon">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">What's in each capsule</h2>
            <p className="mt-5 max-w-[46ch] text-ink-soft">
              Vitamin D3 and Vitamin K2 are often taken together. D-NEX combines both in a single capsule for a simple
              daily routine.
            </p>
            <table className="mt-10 w-full max-w-lg text-left">
              <caption className="sr-only">D-NEX Vitamin D3 &amp; K2 product details</caption>
              <tbody>
                {dnex.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-rule">
                    <th scope="row" className="field-label w-2/5 py-3 pr-6 font-medium">
                      {k}
                    </th>
                    <td className="py-3 text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <FactsPanel />
            <p className="mt-6 text-sm text-mute">
              Food supplements should not replace a varied, balanced diet. If you are pregnant, breastfeeding, taking
              medication (especially blood thinners) or under medical supervision, ask your doctor or pharmacist before
              use.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-6">Where to get D-NEX</h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-ink-soft">
              D-NEX Vitamin D3 &amp; K2 is available in Sri Lanka through Elysium. Contact us to order, or to stock it in
              your pharmacy or clinic.
            </p>
            <Link to="/contact?topic=d-nex" className="btn btn-primary mt-8">
              Contact us about D-NEX
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
