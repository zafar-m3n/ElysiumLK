import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { PartnerBand, SectionHead } from "@/components/Blocks";
import { BrandWall } from "@/components/BrandWall";
import { process } from "@/data/content";
import dnexLifestyle from "@/assets/dnex-vitamin-d3-k2-lifestyle.webp";

function Hero() {
  return (
    <section className="hero-settle relative isolate overflow-hidden bg-sand">
      {/* Phones: the photo sits above the text. Larger screens: it fills the hero behind it. */}
      <div className="relative h-[42svh] min-h-64 overflow-hidden sm:h-[50svh] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Picture
          name="home-hero"
          alt="A glass serum bottle on a white stand against a warm beige wall"
          priority
          className="h-full w-full object-cover object-[14%_70%] lg:object-left"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,transparent_38%,rgba(236,223,205,0.7)_60%,rgba(236,223,205,0.85))] lg:block"
      />
      <div className="container-x grid pb-14 pt-8 sm:pt-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-6 lg:col-start-7">
          <h1 className="font-display text-[clamp(2.75rem,1rem+3.6vw,4.9rem)] leading-[1.02] text-ink">
            <span className="hero-line block">International beauty</span>
            <span className="hero-line block">and health brands,</span>
            <span className="hero-line block">at home in Sri Lanka.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-lead text-ink-soft">
            Elysium Global Holding registers, distributes and markets skincare, dermatology and health brands across Sri
            Lanka, from NMRA approval to the pharmacy shelf.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/contact?topic=partnership" className="btn btn-primary">
              Partner with us
            </Link>
            <Link to="/brands" className="btn btn-secondary">
              See our brands
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="container-x py-20 md:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <p className="font-display text-[clamp(1.9rem,1.2rem+2.6vw,3.4rem)] leading-[1.12] text-ink lg:col-span-8">
          Since 2016 we have brought international skincare to Sri Lankan pharmacies, clinics and homes. Since 2021 we
          have been the exclusive partner of COSRX, now one of the country's leading skincare brands.
        </p>
        <div className="max-w-xl lg:col-span-3 lg:col-start-10">
          <p className="text-ink-soft">
            Elysium is part of a family-run Colombo group that has traded across several industries for more than 15
            years. That stability lets us invest in the brands we carry.
          </p>
          <Link to="/about" className="link mt-4 inline-block font-semibold">
            Our story
          </Link>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="border-y border-line bg-white">
      <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHead title="From registration to the shelf">
              <p>
                One partner for everything a brand needs to sell in Sri Lanka. We take on the regulatory work, the
                logistics and the marketing, so your products reach customers properly.
              </p>
            </SectionHead>
            <Link to="/services" className="link mt-6 inline-block font-semibold">
              How we work with brands
            </Link>
            <div className="mt-10 hidden overflow-hidden rounded-xl lg:block">
              <Picture
                name="operations"
                alt="Shelves stocked with pharmacy and skincare products"
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[4/3] w-full object-cover object-[50%_35%]"
              />
            </div>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {process.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-8 first:border-t-0 first:pt-0">
              <span className="font-display text-3xl leading-none text-ember-ink tabular" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHead title="The brands we carry">
          <p>Twelve international skincare brands, two of them exclusive to Elysium in Sri Lanka.</p>
        </SectionHead>
        <Link to="/brands" className="link shrink-0 font-semibold">
          All brands
        </Link>
      </div>
      <BrandWall className="mt-12" />
    </section>
  );
}

function Dnex() {
  return (
    <section className="bg-white">
      <div className="container-x grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <img
            src={dnexLifestyle}
            alt="D-NEX Vitamin D3 and K2 supplement bottle and box on a sunlit table"
            width="1122"
            height="1402"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-xl object-cover"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <h2 className="font-display text-title text-ink">D-NEX Vitamin D3 &amp; K2</h2>
          <p className="mt-5 max-w-[52ch] text-ink-soft">
            D-NEX is Elysium's own supplement brand, made for Sri Lanka. Each capsule combines 1,000 IU of Vitamin D3 with 45 mcg
            of Vitamin K2 to support bone health and cardiovascular wellness.
          </p>
          <dl className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-lg bg-line ring-1 ring-line">
            {[
              ["Vitamin D3", "1,000 IU"],
              ["Vitamin K2", "45 mcg"],
              ["Format", "Capsules"],
              ["Pack", "120 capsules"],
            ].map(([k, v]) => (
              <div key={k} className="bg-white p-4">
                <dt className="text-sm text-mute">{k}</dt>
                <dd className="tabular mt-1 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products/d-nex-vitamin-d3-k2" className="btn btn-primary">
              About D-NEX
            </Link>
            <Link to="/contact?topic=d-nex" className="btn btn-secondary">
              Order or stock D-NEX
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cosrx() {
  return (
    <section className="on-harbour bg-harbour text-on-harbour">
      <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <h2 className="font-display text-title text-white">How we built COSRX in Sri Lanka</h2>
          <p className="mt-6 max-w-[52ch] text-on-harbour-soft">
            When Korean skincare took off locally, we became COSRX's exclusive partner. Today it is one of the leading
            skincare brands in the country.
          </p>
          <Link to="/cosrx-success-story" className="btn btn-secondary mt-9">
            Read the COSRX story
          </Link>
        </div>
        <ul className="self-end border-t border-harbour-line md:col-span-5 md:col-start-8">
          {[
            "Registered the brand and its products with the NMRA",
            "Built and ran COSRX Sri Lanka's Instagram, Facebook and TikTok",
            "Brought dermatologists and skin clinics on board",
            "Won shelf space in malls and pharmacy chains",
          ].map((item) => (
            <li key={item} className="border-b border-harbour-line py-4 text-on-harbour">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Process />
      <Brands />
      <Dnex />
      <Cosrx />
      <PartnerBand />
    </>
  );
}
