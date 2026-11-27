import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { BrandCarousel } from "@/components/BrandCarousel";
import { PartnerInvite, Reveal } from "@/components/Blocks";
import { FacetFold } from "@/components/FacetFold";
import { HexFrame } from "@/components/HexFrame";
import { Staircase } from "@/components/Staircase";
import { process } from "@/data/content";
import bottle from "@/assets/dnex-vitamin-d3-k2-bottle.webp";
import boxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";
import cosrxLogo from "@/assets/cosrx.png";

// Hero: the introduction beside a honeycomb of three cells.
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="iso-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_90%)]" />
      <div className="container-x grid items-center gap-14 pb-20 pt-12 md:pt-16 lg:grid-cols-12 lg:pb-28">
        <div className="hero-rise lg:col-span-6">
          <h1 className="max-w-[15ch] text-display text-ink">International skincare and health brands, brought to Sri Lanka</h1>
          <p className="mt-7 max-w-[50ch] text-lead text-ink-soft">
            Elysium Global Holding is a Colombo importer, distributor and brand builder. We register, distribute and
            market brands such as COSRX, LANEIGE and Anua, alongside our own D-NEX supplements.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact?topic=partnership" className="btn btn-primary">
              Partner with us
            </Link>
            <Link to="/brands" className="btn btn-secondary">
              See our brands
            </Link>
          </div>
        </div>

        {/* Honeycomb: the main photo, the D-NEX bottle and the founding year, interlocked. */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none">
          <div className="ml-auto w-[72%]">
            <HexFrame reveal={false}>
              <Picture
                name="home-hero"
                alt="A glass serum bottle on a white stand against a warm beige wall"
                priority
                sizes="(min-width: 1024px) 34vw, 70vw"
                className="h-full w-full object-cover object-[6%_62%]"
              />
            </HexFrame>
          </div>
          <div className="hex absolute bottom-[-2%] left-[4%] aspect-[1/1.1547] w-[36%] overflow-hidden bg-mist">
            <img src={bottle} alt="D-NEX Vitamin D3 and K2 bottle" width="1122" height="1402" className="h-full w-full object-cover" />
          </div>
          <div className="hex absolute left-[8%] top-[6%] grid aspect-[1/1.1547] w-[26%] place-items-center bg-amber text-center text-ink">
            <p className="leading-tight">
              <span className="block text-sm">Since</span>
              <span className="block text-[clamp(1.4rem,1rem+1.4vw,2.2rem)] font-semibold">2016</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section id="brands" className="scroll-mt-20 overflow-hidden bg-mist py-24 md:py-32">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 className="text-title text-ink lg:col-span-6">The brands we carry</h2>
        <div className="text-lg text-ink-soft lg:col-span-5 lg:col-start-8">
          <p>
            Twelve international skincare brands, registered, distributed and marketed in Sri Lanka by Elysium.{" "}
            <span className="font-semibold text-ink">COSRX</span> and{" "}
            <span className="font-semibold text-ink">Dose &amp; Co</span> are exclusive to us.
          </p>
        </div>
      </div>
      <div className="mt-14">
        <BrandCarousel />
      </div>
      <div className="container-x mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
        <p className="flex items-center gap-2 text-ink-soft">
          <span aria-hidden className="hex inline-block h-4 w-3.5 bg-orange" />
          Orange rim: exclusive to Elysium in Sri Lanka
        </p>
        <Link to="/brands" className="btn btn-primary">
          See all brands
        </Link>
        <Link to="/contact?topic=partnership" className="link">
          Want your brand here? Talk to us
        </Link>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="defer-render bg-mist">
      <div className="container-x py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[16ch] text-title text-ink lg:col-span-7">Five steps from registration to recommendation</h2>
          <p className="text-lg text-ink-soft lg:col-span-4 lg:col-start-9">
            Each step builds on the last. Choose one to see what we do.
          </p>
        </div>
        <div className="mt-14">
          <Staircase steps={process} />
        </div>
      </div>
    </section>
  );
}

// D-NEX: the product hexagon breaks out of the top of the orange section.
function Dnex() {
  return (
    <section className="defer-render on-ember relative mt-32 bg-ember text-white md:mt-48">
      <div className="container-x grid gap-12 pb-20 lg:grid-cols-12 lg:pb-28">
        <div className="-mt-24 w-full max-w-sm justify-self-center md:-mt-40 lg:col-span-5 lg:max-w-none">
          <div className="hex bg-white p-[3%]">
            <div className="hex aspect-[1/1.1547] overflow-hidden">
              <img
                src={boxBottle}
                alt="D-NEX Vitamin D3 and K2 box and bottle"
                width="1122"
                height="1402"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <h2 className="text-[clamp(2.6rem,1.4rem+4vw,5rem)] leading-[1.02]">D-NEX Vitamin D3 &amp; K2</h2>
          <p className="mt-6 max-w-[46ch] text-lg text-white/90">
            Our own brand, made for Sri Lanka. Each capsule combines Vitamin D3 with Vitamin K2 to support bone health and
            cardiovascular wellness.
          </p>
          <dl className="mt-10 flex flex-wrap gap-3">
            {[
              ["Vitamin D3", "1,000 IU"],
              ["Vitamin K2", "45 mcg"],
              ["Capsules", "120"],
            ].map(([k, v]) => (
              <div key={k} className="hex grid aspect-[1/1.1547] w-28 place-items-center bg-white text-center text-ink sm:w-32">
                <div>
                  <dt className="text-xs text-mute sm:text-sm">{k}</dt>
                  <dd className="tabular text-xl font-semibold sm:text-2xl">{v}</dd>
                </div>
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
      </div>
    </section>
  );
}

// COSRX: a journey line from 2019 to today.
function Cosrx() {
  const stops = [
    ["2019", "Korean skincare demand grows. We introduce Korean brands to local retailers."],
    ["2021", "Elysium becomes COSRX's exclusive distributor in Sri Lanka."],
    ["2022", "We grow the brand through social media, clinics, retail and NMRA registration."],
    ["Today", "COSRX is one of the leading skincare brands in Sri Lanka."],
  ];
  return (
    <section className="defer-render container-x py-24 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <img src={cosrxLogo} alt="COSRX" width="494" height="102" loading="lazy" className="h-8 w-auto" />
          <h2 className="mt-6 max-w-[18ch] text-title text-ink">How COSRX became a leading brand in Sri Lanka</h2>
        </div>
        <Link to="/cosrx-success-story" className="btn btn-secondary shrink-0">
          Read the COSRX story
        </Link>
      </div>
      <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute left-6 top-0 h-full w-px bg-line md:left-0 md:top-7 md:h-px md:w-full" />
        {stops.map(([year, text], i) => (
          <li key={year} className="relative pl-20 md:pl-0">
            <span
              className={`hex absolute left-0 top-0 grid h-14 w-12 place-items-center text-sm font-semibold md:relative ${
                i === stops.length - 1 ? "bg-ember text-white" : "bg-orange text-ink"
              }`}
            >
              {year}
            </span>
            <p className={`text-lg md:mt-6 ${i === stops.length - 1 ? "font-semibold text-ink" : "text-ink-soft"}`}>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <FacetFold
        parts={[
          {
            title: "We bring brands to Sri Lanka",
            body: "Twelve international skincare and dermatology brands, from COSRX and LANEIGE to Anua and Torriden, registered, distributed and marketed by Elysium.",
            to: "/brands",
            cta: "See our brands",
          },
          {
            title: "We take them to market",
            body: "NMRA registration, quality systems, nationwide distribution, marketing and a network of dermatologists and clinics. One partner for all of it.",
            to: "/services",
            cta: "How we work",
            extra: (
              <Reveal className="mt-8 overflow-hidden rounded-2xl">
                <Picture
                  name="operations"
                  alt="Shelves stocked with pharmacy and skincare products"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[16/9] w-full object-cover object-[50%_40%]"
                />
              </Reveal>
            ),
          },
          {
            title: "We make our own",
            body: "D-NEX Vitamin D3 & K2 is Elysium's own supplement brand: 1,000 IU Vitamin D3 and 45 mcg Vitamin K2 in each capsule.",
            to: "/products/d-nex-vitamin-d3-k2",
            cta: "Discover D-NEX",
          },
        ]}
      />
      <Process />
      <Dnex />
      <Cosrx />
      <PartnerInvite />
    </>
  );
}
