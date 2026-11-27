import { Link } from "react-router-dom";
import { PageOpening, PartnerInvite } from "@/components/Blocks";
import { BrandHoneycomb } from "@/components/BrandHoneycomb";
import { brands, ownBrands } from "@/data/content";

// One of Elysium's own brands: product in a hexagon, figures, and a link to its own page.
function OwnBrand({ brand, flip }) {
  return (
    <li className="grid items-center gap-12 lg:grid-cols-12">
      <div className={`mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
        <div className="hex bg-white p-[3%]">
          <div className="hex aspect-[1/1.1547] overflow-hidden">
            <img src={brand.image} alt={brand.imageAlt} width="1122" height="1402" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
      <div className={`lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>
        <h3 className="text-[clamp(2.4rem,1.4rem+3.4vw,4.4rem)] leading-[1.02]">
          {brand.name} <span className="block text-white/90">{brand.product}</span>
        </h3>
        <p className="mt-6 max-w-[46ch] text-lg text-white/90">{brand.summary}</p>
        <dl className="mt-9 flex flex-wrap gap-3">
          {brand.facts.map(([k, v]) => (
            <div key={k} className="hex grid aspect-[1/1.1547] w-28 place-items-center bg-white text-center text-ink sm:w-32">
              <div className="flex flex-col-reverse">
                <dt className="text-xs text-mute sm:text-sm">{k}</dt>
                <dd className="tabular text-xl font-semibold sm:text-2xl">{v}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to={brand.to} className="btn btn-primary">
            Discover {brand.name}
          </Link>
          <Link to={brand.enquire} className="btn btn-secondary">
            Order or stock {brand.name}
          </Link>
        </div>
      </div>
    </li>
  );
}

export default function Brands() {
  const exclusive = brands.filter((b) => b.exclusive).map((b) => b.name);
  return (
    <>
      <PageOpening
        title="Our brands"
        lead={`Twelve international skincare brands, registered, distributed and marketed in Sri Lanka by Elysium, and our own brands, ${ownBrands.map((b) => b.name).join(" and ")}. ${exclusive.join(" and ")} are exclusive to us.`}
        image="kbeauty-products"
        alt="Skincare tubes, bottles and jars on an orange background"
        position="40% 50%"
      >
        <a href="#international" className="btn btn-primary">
          International brands ({brands.length})
        </a>
        <a href="#own-brands" className="btn btn-secondary">
          Our own {ownBrands.length === 1 ? "brand" : "brands"}
        </a>
      </PageOpening>

      <section id="international" aria-labelledby="international-title" className="scroll-mt-20 bg-mist">
        <div className="container-x py-24 md:py-32">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 id="international-title" className="max-w-[14ch] text-title text-ink lg:col-span-6">
              International brands
            </h2>
            <p className="text-lg text-ink-soft lg:col-span-5 lg:col-start-8">
              We work with brand owners and large wholesale distributors in South Korea and beyond to bring proven skincare
              to Sri Lanka. Brands with an orange rim are distributed here only by Elysium.
            </p>
          </div>
          <div className="mt-16 pb-[9.5%] md:pb-[6.8%] lg:pb-[5.2%]">
            <BrandHoneycomb />
          </div>
        </div>
      </section>

      <section
        id="own-brands"
        aria-labelledby="own-brands-title"
        className="on-ember facet-top scroll-mt-20 bg-ember pt-16 text-white md:pt-24"
      >
        <div className="container-x pb-24 md:pb-32">
          <h2 id="own-brands-title" className="text-title">
            Our own {ownBrands.length === 1 ? "brand" : "brands"}
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg text-white/90">
            Products we create and own, made for Sri Lanka. Each has its own page with the full details.
          </p>
          <ul className="mt-16 space-y-24">
            {ownBrands.map((b, i) => (
              <OwnBrand key={b.id} brand={b} flip={i % 2 === 1} />
            ))}
          </ul>
        </div>
      </section>

      <PartnerInvite title="Want your brand on this page?" />
    </>
  );
}
