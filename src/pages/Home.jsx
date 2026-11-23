import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { DocHead, Fields, PartnerBand } from "@/components/Blocks";
import { Journey } from "@/components/Journey";
import { Register } from "@/components/Register";
import { Stamp } from "@/components/Stamp";
import dnexLifestyle from "@/assets/dnex-vitamin-d3-k2-lifestyle.webp";

function Hero() {
  return (
    <section className="container-x pt-8 sm:pt-10">
      <DocHead title="Import manifest" refText="Elysium Global Holding, Colombo" />

      <h1 className="font-display mt-10 text-[clamp(3.1rem,0.5rem+8.6vw,8.1rem)] leading-[0.94] text-ink lg:mt-14 lg:whitespace-nowrap">
        From Seoul <br className="lg:hidden" />
        to the shelf.
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <p className="max-w-[48ch] text-lead text-ink-soft lg:col-span-6">
          We bring international skincare, dermatology and health brands to Sri Lanka, and handle every step between:
          registration, quality, distribution and marketing.
        </p>
        <div className="flex flex-wrap items-start gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end lg:pt-1">
          <Link to="/contact?topic=partnership" className="btn btn-primary">
            Partner with us
          </Link>
          <Link to="/brands" className="btn btn-secondary">
            See the brands
          </Link>
        </div>
      </div>

      <div className="relative mt-12 lg:mt-16">
        <div className="overflow-hidden bg-sand">
          <Picture
            name="home-hero"
            alt="A glass serum bottle on a white stand against a warm beige wall"
            priority
            sizes="(min-width: 1344px) 1248px, 100vw"
            className="aspect-[4/3] w-full object-cover object-[12%_60%] sm:aspect-[2/1] sm:object-left"
          />
        </div>

        {/* The manifest slip: real facts, set as fields. */}
        <div className="relative -mt-10 ml-auto w-[92%] sm:-mt-16 sm:w-[27rem] lg:absolute lg:-bottom-14 lg:right-10 lg:mt-0">
          <div className="sheet perforated p-6 pb-9">
          <DocHead title="Consignment" refText="EGH / 2016" />
          <Fields
            cols="grid-cols-2"
            items={[
              ["Origin", "Seoul and beyond"],
              ["Destination", "Sri Lanka"],
              ["Partner brands", "12 international"],
              ["Exclusive", "COSRX, Dose & Co"],
              ["Consignee", "Elysium Global"],
              ["Trading since", "2016"],
            ]}
          />
          </div>
          <Stamp
            top="Elysium checkpoint"
            bottom="Colombo, Sri Lanka"
            center="Cleared"
            sub="For sale"
            rotate={-12}
            size={112}
            className="absolute -right-3 -top-12 sm:-right-8"
          />
        </div>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="container-x pt-24 lg:pt-36">
      <div className="grid gap-8 border-t-[1.5px] border-ink pt-8 lg:grid-cols-12">
        <p className="field-label lg:col-span-2">Consignee</p>
        <p className="font-display text-[clamp(1.8rem,1.2rem+2.2vw,3rem)] leading-[1.12] text-ink lg:col-span-7">
          Since 2016 we have brought international skincare to Sri Lankan pharmacies, clinics and homes. Since 2021 we
          have been the exclusive partner of COSRX, now one of the country's leading skincare brands.
        </p>
        <div className="lg:col-span-3">
          <p className="text-ink-soft">
            Elysium is part of a family-run Colombo group that has traded across several industries for more than 15
            years.
          </p>
          <Link to="/about" className="link mt-3 inline-block font-semibold">
            Our story
          </Link>
        </div>
      </div>
    </section>
  );
}

function RegisterExtract() {
  return (
    <section className="defer-render bg-carbon">
      <div className="container-x py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-6">The consignment register</h2>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-ink-soft">
              Twelve international skincare brands are on our register today. Two of them are distributed in Sri Lanka
              only by Elysium.
            </p>
            <Link to="/brands" className="link mt-3 inline-block font-semibold">
              Read the full register
            </Link>
          </div>
        </div>
        <Register limit={6} className="mt-12" />
      </div>
    </section>
  );
}

function DnexLabel() {
  return (
    <section className="defer-render container-x py-20 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img
            src={dnexLifestyle}
            alt="D-NEX Vitamin D3 and K2 supplement bottle and box on a sunlit table"
            width="1122"
            height="1402"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="font-display text-title text-ink">D-NEX Vitamin D3 &amp; K2</h2>
          <p className="mt-5 max-w-[50ch] text-ink-soft">
            Our own brand, made for Sri Lanka. Each capsule combines Vitamin D3 with Vitamin K2 to support bone health
            and cardiovascular wellness.
          </p>

          {/* Dispensary label */}
          <div className="sheet mt-9 max-w-lg p-6">
            <div className="flex items-baseline justify-between border-b-[6px] border-ink pb-2">
              <span className="font-cond text-3xl font-semibold tracking-wide text-ink">D-NEX</span>
              <span className="field-label">Dietary supplement</span>
            </div>
            <dl className="tabular">
              {[
                ["Vitamin D3", "1,000 IU"],
                ["Vitamin K2", "45 mcg"],
                ["Per container", "120 capsules"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between border-b border-rule py-3">
                  <dt className="font-semibold text-ink">{k}</dt>
                  <dd className="field-value">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="field-label mt-3">Amount per capsule. Brand owner: Elysium Global Holding.</p>
          </div>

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

function CaseFile() {
  return (
    <section className="defer-render on-harbour bg-harbour text-on-harbour">
      <div className="container-x py-20 md:py-28">
        <DocHead title="Case file" refText="COSRX Sri Lanka" />
        <div className="grid gap-12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-title text-white">How we built COSRX in Sri Lanka</h2>
            <p className="mt-6 max-w-[50ch] text-on-harbour-soft">
              When Korean skincare took off locally, we became COSRX's exclusive partner. Today it is one of the leading
              skincare brands in the country.
            </p>
            <Fields
              className="mt-8 max-w-md"
              items={[
                ["Partner since", "2021"],
                ["Status", "Exclusive distributor"],
              ]}
            />
            <Link to="/cosrx-success-story" className="btn btn-secondary mt-10">
              Open the case file
            </Link>
          </div>
          <ol className="lg:col-span-5 lg:col-start-8">
            {[
              "Registered the brand and its products with the NMRA",
              "Built and ran COSRX Sri Lanka's Instagram, Facebook and TikTok",
              "Brought dermatologists and skin clinics on board",
              "Won shelf space in malls and pharmacy chains",
            ].map((item, i) => (
              <li key={item} className="grid grid-cols-[3rem_1fr] border-b border-harbour-rule py-5 first:border-t">
                <span className="field-value tabular !text-stamp-light">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-on-harbour">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Background />
      <Journey />
      <RegisterExtract />
      <DnexLabel />
      <CaseFile />
      <PartnerBand stamp />
    </>
  );
}
