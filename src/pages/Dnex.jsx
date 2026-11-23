import { useState } from "react";
import { Link } from "react-router-dom";
import { Bone, HeartPulse, Pill } from "lucide-react";
import { dnex } from "@/data/content";
import lifestyle from "@/assets/dnex-vitamin-d3-k2-lifestyle.webp";
import boxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";
import bottle from "@/assets/dnex-vitamin-d3-k2-bottle.webp";

const gallery = [
  { src: lifestyle, alt: "D-NEX Vitamin D3 and K2 box and bottle on a sunlit table with capsules" },
  { src: boxBottle, alt: "D-NEX Vitamin D3 and K2 box and bottle" },
  { src: bottle, alt: "D-NEX Vitamin D3 and K2 bottle, 120 capsules" },
];

const icons = [Bone, HeartPulse, Pill];

function Gallery() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-white ring-1 ring-line">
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
            className="overflow-hidden rounded-lg ring-1 ring-line transition-shadow aria-pressed:ring-2 aria-pressed:ring-ember-ink"
          >
            <img src={g.src} alt="" width="1122" height="1402" loading="lazy" className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Dnex() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x pt-8 text-sm text-mute">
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

      <section className="container-x grid gap-12 pb-20 pt-8 md:grid-cols-12 md:pb-28 md:pt-12">
        <div className="md:col-span-6">
          <Gallery />
        </div>
        <div className="md:col-span-5 md:col-start-8 md:pt-6">
          <h1 className="font-display text-[clamp(2.6rem,1.8rem+3vw,4.5rem)] leading-[1.02] text-ink">
            <span className="block">D-NEX</span> Vitamin D3 &amp; K2
          </h1>
          <p className="mt-3 text-mute">By Elysium Global Holding</p>
          <p className="tabular mt-4 text-lg font-semibold text-ink">
            {dnex.strength}
            <span className="block font-normal text-ink-soft">{dnex.count}</span>
          </p>
          <p className="mt-6 text-ink-soft">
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

          <ul className="mt-12 space-y-6 border-t border-line pt-8">
            {dnex.benefits.map((b, i) => {
              const Icon = icons[i];
              return (
                <li key={b.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-sand text-ember-deep">
                    <Icon aria-hidden size={20} strokeWidth={1.6} />
                  </span>
                  <div>
                    <h2 className="font-semibold text-ink">{b.title}</h2>
                    <p className="mt-1 text-ink-soft">{b.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <h2 className="font-display text-title text-ink">Product details</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <table className="w-full text-left">
              <caption className="sr-only">D-NEX Vitamin D3 &amp; K2 product details</caption>
              <tbody>
                {dnex.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-line">
                    <th scope="row" className="w-2/5 py-4 pr-6 font-medium text-mute">
                      {k}
                    </th>
                    <td className="py-4 text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-8 max-w-[60ch] text-sm text-mute">
              Food supplements should not replace a varied, balanced diet. If you are pregnant, breastfeeding, taking
              medication (especially blood thinners) or under medical supervision, ask your doctor or pharmacist before
              use.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="font-display text-title text-ink">Where to get D-NEX</h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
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
