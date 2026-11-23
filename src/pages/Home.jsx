import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { Aperture } from "@/components/Aperture";
import { BrandWall } from "@/components/BrandWall";
import { OrangeChapter, PartnerInvite, Reveal, SectionHead } from "@/components/Blocks";
import { process } from "@/data/content";
import boxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";
import cosrxLogo from "@/assets/cosrx.png";

function Opening() {
  return (
    <section className="container-x pb-14 pt-16 text-center sm:pt-24 md:pb-20">
      <div className="hero-rise">
        <h1 className="font-display mx-auto max-w-[15ch] text-display text-ink">
          International skincare and health brands, brought to Sri Lanka
        </h1>
        <p className="mx-auto mt-8 max-w-[54ch] text-lead text-ink-soft">
          Elysium Global Holding is a Colombo importer, distributor and brand builder. We register, distribute and
          market brands such as COSRX, LANEIGE and Anua, alongside our own D-NEX supplements.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/contact?topic=partnership" className="btn btn-primary">
            Partner with us
          </Link>
          <Link to="/brands" className="btn btn-secondary">
            Our brands
          </Link>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="container-x py-24 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <p className="font-display-text text-[clamp(1.7rem,1.2rem+1.9vw,3rem)] leading-[1.22] text-ink lg:col-span-7">
          We are the partner international brands rely on to enter and grow in Sri Lanka, from regulatory approval to the
          pharmacy shelf, and to the dermatologists, clinics and retailers who recommend them.
        </p>
        <dl className="self-end border-t border-ink lg:col-span-4 lg:col-start-9">
          {[
            ["Founded", "2016, Colombo"],
            ["Partner brands", "Twelve international"],
            ["Exclusive in Sri Lanka", "COSRX, Dose & Co"],
            ["Part of", "A family group trading 15+ years"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 border-b border-hair py-4">
              <dt className="meta">{k}</dt>
              <dd className="text-right font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section className="defer-render bg-pearl">
      <div className="container-x py-24 md:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead title="The brands we carry" />
          <Link to="/brands" className="link shrink-0 font-semibold">
            All brands
          </Link>
        </div>
        <BrandWall className="mt-14" />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="defer-render container-x py-24 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead title="What we do for a brand">
              <p>One partner for everything a brand needs to sell in Sri Lanka.</p>
            </SectionHead>
            <Link to="/services" className="link mt-6 inline-block font-semibold">
              How we work
            </Link>
            <Reveal className="mt-12 hidden lg:block">
              <Picture
                name="operations"
                alt="Shelves stocked with pharmacy and skincare products"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {process.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[4rem_1fr] border-t border-hair py-10 first:border-ink sm:grid-cols-[6rem_1fr]"
            >
              <span aria-hidden className="font-display tabular text-5xl leading-none text-orange sm:text-6xl">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-[2rem] leading-tight text-ink">{step.title}</h3>
                <p className="mt-3 text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Dnex() {
  return (
    <OrangeChapter className="defer-render">
      <div className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(3rem,1.6rem+5vw,7rem)] leading-[0.98] text-white">
            D-NEX Vitamin D3 &amp; K2
          </h2>
          <p className="mt-8 max-w-[46ch] text-lg">
            Our own brand, made for Sri Lanka. Each capsule combines Vitamin D3 with Vitamin K2 to support bone health and
            cardiovascular wellness.
          </p>
          <dl className="mt-10 grid max-w-lg grid-cols-3 border-y border-ink/30">
            {[
              ["Vitamin D3", "1,000 IU"],
              ["Vitamin K2", "45 mcg"],
              ["Capsules", "120"],
            ].map(([k, v], i) => (
              <div key={k} className={`py-4 ${i ? "border-l border-ink/30 pl-4" : ""}`}>
                <dt className="meta">{k}</dt>
                <dd className="font-display tabular mt-1 text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/products/d-nex-vitamin-d3-k2" className="btn btn-primary">
              Discover D-NEX
            </Link>
            <Link to="/contact?topic=d-nex" className="btn btn-secondary">
              Order or stock D-NEX
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal className="bg-white p-4 sm:p-6">
            <img
              src={boxBottle}
              alt="D-NEX Vitamin D3 and K2 box and bottle"
              width="1122"
              height="1402"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
        </div>
      </div>
    </OrangeChapter>
  );
}

function Cosrx() {
  return (
    <section className="defer-render container-x py-24 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <img src={cosrxLogo} alt="COSRX" width="494" height="102" loading="lazy" className="h-8 w-auto mix-blend-multiply" />
          <blockquote className="font-display mt-10 text-[clamp(2.2rem,1.4rem+3vw,4.4rem)] leading-[1.06] text-ink">
            Our exclusive partner since 2021, COSRX is now one of the leading skincare brands in Sri Lanka.
          </blockquote>
          <Link to="/cosrx-success-story" className="btn btn-secondary mt-12">
            Read the COSRX story
          </Link>
        </div>
        <ul className="self-end lg:col-span-4 lg:col-start-9">
          {[
            "Registered the brand and its products with the NMRA",
            "Built and ran COSRX Sri Lanka's social channels",
            "Brought dermatologists and skin clinics on board",
            "Won shelf space in malls and pharmacy chains",
          ].map((item) => (
            <li key={item} className="flex gap-4 border-t border-hair py-5 text-ink last:border-b">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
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
      <Opening />
      <Aperture name="home-hero" alt="A glass serum bottle on a white stand against a warm beige wall">
        <div className="container-x pb-8 sm:pb-12">
          <p className="ml-auto max-w-sm bg-white/85 p-5 text-[0.95rem] text-ink backdrop-blur-sm sm:p-6">
            Registered with the NMRA, distributed nationwide and recommended by leading Sri Lankan dermatologists.
          </p>
        </div>
      </Aperture>
      <Introduction />
      <Brands />
      <Services />
      <Dnex />
      <Cosrx />
      <PartnerInvite />
    </>
  );
}
