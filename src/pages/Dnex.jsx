import { useState } from "react";
import { Link } from "react-router-dom";
import { OrangeChapter, Reveal } from "@/components/Blocks";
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
      <div className="overflow-hidden bg-pearl">
        <img
          key={active}
          src={gallery[active].src}
          alt={gallery[active].alt}
          width="1122"
          height="1402"
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover motion-safe:animate-[rise_0.9s_var(--ease-cine)]"
        />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4" role="group" aria-label="Product photos">
        {gallery.map((g, i) => (
          <button
            key={g.alt}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            aria-label={`Show photo ${i + 1}: ${g.alt}`}
            className="relative overflow-hidden after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-500 aria-pressed:after:scale-x-100"
          >
            <img
              src={g.src}
              alt=""
              width="1122"
              height="1402"
              loading="lazy"
              className="aspect-square w-full object-cover opacity-70 transition-opacity hover:opacity-100 [[aria-pressed=true]>&]:opacity-100"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Dnex() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-x meta pt-8">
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

      <section className="container-x grid gap-14 pb-24 pt-10 lg:grid-cols-12 lg:pb-32">
        <div className="lg:col-span-6">
          <Gallery />
        </div>
        <div className="hero-rise lg:col-span-5 lg:col-start-8 lg:pt-10">
          <h1 className="font-display text-[clamp(3.2rem,1.6rem+5vw,6.8rem)] leading-[0.96] text-ink">
            <span className="block">D-NEX</span>
            <span className="block">Vitamin D3 &amp; K2</span>
          </h1>
          <p className="meta mt-5">By Elysium Global Holding</p>
          <p className="mt-8 text-lead text-ink-soft">
            A daily dietary supplement that pairs Vitamin D3 with Vitamin K2. Formulated to support bone health, with
            added cardiovascular support, in an easy one-capsule format.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact?topic=d-nex" className="btn btn-primary">
              Enquire about D-NEX
            </Link>
            <Link to="/contact?topic=d-nex-trade" className="btn btn-secondary">
              Stock it in your pharmacy
            </Link>
          </div>
        </div>
      </section>

      <OrangeChapter className="defer-render">
        <div className="container-x py-24 md:py-32">
          <dl className="grid gap-12 sm:grid-cols-3">
            {[
              ["Vitamin D3", "1,000", "IU per capsule"],
              ["Vitamin K2", "45", "mcg per capsule"],
              ["Capsules", "120", "per bottle"],
            ].map(([k, v, unit]) => (
              <div key={k} className="border-t border-ink/30 pt-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="mt-3">
                  <span className="font-display tabular block text-[clamp(4rem,2rem+6vw,8rem)] leading-none text-white">{v}</span>
                  <span className="mt-2 block">{unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </OrangeChapter>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">Made for a simple daily routine</h2>
            <ul className="mt-10 border-t border-ink">
              {dnex.benefits.map((b) => (
                <li key={b.title} className="border-b border-hair py-6">
                  <h3 className="font-display text-2xl text-ink">{b.title}</h3>
                  <p className="mt-2 text-ink-soft">{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <img
                src={lifestyle}
                alt="D-NEX Vitamin D3 and K2 on a sunlit table beside a glass of water"
                width="1122"
                height="1402"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="defer-render bg-pearl">
        <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">Product details</h2>
            <p className="mt-6 max-w-[44ch] text-ink-soft">
              D-NEX Vitamin D3 &amp; K2 is available in Sri Lanka through Elysium. Contact us to order, or to stock it in
              your pharmacy or clinic.
            </p>
            <Link to="/contact?topic=d-nex" className="btn btn-primary mt-9">
              Contact us about D-NEX
            </Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <table className="w-full text-left">
              <caption className="sr-only">D-NEX Vitamin D3 &amp; K2 product details</caption>
              <tbody className="border-t border-ink">
                {dnex.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-hair">
                    <th scope="row" className="meta w-2/5 py-4 pr-6 font-normal">
                      {k}
                    </th>
                    <td className="py-4 text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="meta mt-8 max-w-[60ch]">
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
