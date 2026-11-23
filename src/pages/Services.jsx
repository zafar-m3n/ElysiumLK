import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { DocHead, DocOpening, PartnerBand } from "@/components/Blocks";
import { Stamp } from "@/components/Stamp";
import { process, salesChannels, strengths } from "@/data/content";

const sheetsMeta = [
  { doc: "Registration file", stamp: "Registered", sub: "NMRA" },
  { doc: "Quality record", stamp: "Quality", sub: "QMS" },
  { doc: "Dispatch note", stamp: "Dispatched", sub: "Nationwide" },
  { doc: "Marketing brief", stamp: "Launched", sub: "On & offline" },
  { doc: "Clinic referral", stamp: "Referred", sub: "Dermatology" },
];

export default function Services() {
  return (
    <>
      <DocOpening
        docTitle="Partner dossier"
        refText="How Elysium takes a brand to market"
        title="Everything a brand needs to sell in Sri Lanka"
        lead="We take international beauty and health brands from regulatory approval to nationwide sales, then keep building demand. One partner, accountable for the whole journey."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/contact?topic=partnership" className="btn btn-primary">
            Partner with us
          </Link>
          <Link to="/cosrx-success-story" className="btn btn-secondary">
            See it in practice: COSRX
          </Link>
        </div>
      </DocOpening>

      {/* The dossier: each step is a sheet that stacks on the last as you scroll. */}
      <section aria-labelledby="dossier-title" className="bg-carbon">
        <div className="container-x py-20 md:py-28">
          <h2 id="dossier-title" className="font-display max-w-[18ch] text-title text-ink">
            Five steps, one file
          </h2>
          <ol className="mt-14">
            {process.map((step, i) => (
              <li
                key={step.title}
                className="sheet mb-6 p-6 sm:p-10 lg:sticky lg:mb-10"
                style={{ top: `${6 + i * 1.25}rem` }}
              >
                <DocHead title={sheetsMeta[i].doc} refText={`Step ${i + 1} of ${process.length}`} />
                <div className="grid gap-8 pt-8 sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <h3 className="font-display text-[clamp(2.2rem,1.6rem+2vw,3.4rem)] leading-none text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-5 max-w-[60ch] text-ink-soft">{step.body}</p>
                  </div>
                  <Stamp
                    top="Elysium checkpoint"
                    bottom={`Step ${i + 1} · Sri Lanka`}
                    center={sheetsMeta[i].stamp}
                    sub={sheetsMeta[i].sub}
                    rotate={[-8, 6, -3, 9, -11][i]}
                    size={150}
                    className="w-28 sm:w-36"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="hidden lg:col-span-5 lg:block">
          <Picture
            name="operations"
            alt="Shelves stocked with pharmacy and skincare products"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <DocHead title="Distribution list" refText="Extract" />
          <h2 className="font-display mt-10 max-w-[16ch] text-title text-ink">Where your products will be sold</h2>
          <p className="mt-5 max-w-[56ch] text-ink-soft">
            Our products reach customers through pharmacies, skin clinics, hospitals, malls, e-commerce platforms and
            online pharmacies. Some of the partners we already supply:
          </p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {[
              ["Pharmacies", salesChannels.pharmacies],
              ["Skin clinics", salesChannels.clinics],
            ].map(([label, list]) => (
              <div key={label}>
                <h3 className="field-label border-b-[1.5px] border-ink pb-2">{label}</h3>
                <ul>
                  {list.map((p) => (
                    <li key={p} className="border-b border-rule py-3 text-ink">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-harbour bg-harbour">
        <div className="container-x py-20 md:py-28">
          <DocHead title="References" refText="Why brands choose Elysium" />
          <h2 className="font-display mt-10 max-w-[20ch] text-title text-white">Why brands choose Elysium</h2>
          <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s) => (
              <div key={s.title} className="border-t border-harbour-rule pt-5">
                <dt className="font-cond text-2xl font-semibold text-white">{s.title}</dt>
                <dd className="mt-2 text-on-harbour-soft">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PartnerBand />
    </>
  );
}
