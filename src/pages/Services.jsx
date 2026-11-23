import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { PageIntro, PartnerBand, SectionHead } from "@/components/Blocks";
import { process, salesChannels, strengths } from "@/data/content";

export default function Services() {
  return (
    <>
      <PageIntro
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
      </PageIntro>

      <section className="border-y border-line bg-white">
        <div className="container-x py-20 md:py-28">
          <SectionHead title="How we take a brand to market" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line md:grid-cols-2 xl:grid-cols-5">
            {process.map((step, i) => (
              <li key={step.title} className="flex flex-col bg-white p-7 md:last:col-span-2 xl:last:col-span-1">
                <span className="font-display tabular text-5xl leading-none text-ember-ink" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-8 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-[0.975rem] text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="hidden lg:col-span-5 lg:block">
          <div className="overflow-hidden rounded-xl">
            <Picture
              name="operations"
              alt="Shelves stocked with pharmacy and skincare products"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHead title="Where your products will be sold">
            <p>
              Our products reach customers through pharmacies, skin clinics, hospitals, malls, e-commerce platforms and
              online pharmacies. Some of the partners we already supply:
            </p>
          </SectionHead>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="border-b-2 border-ink pb-3 font-semibold text-ink">Pharmacies</h3>
              <ul className="mt-2">
                {salesChannels.pharmacies.map((p) => (
                  <li key={p} className="border-b border-line py-3 text-ink-soft">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="border-b-2 border-ink pb-3 font-semibold text-ink">Skin clinics</h3>
              <ul className="mt-2">
                {salesChannels.clinics.map((p) => (
                  <li key={p} className="border-b border-line py-3 text-ink-soft">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="on-harbour bg-harbour">
        <div className="container-x py-20 md:py-28">
          <h2 className="font-display max-w-[20ch] text-title text-white">Why brands choose Elysium</h2>
          <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s) => (
              <div key={s.title} className="border-t border-harbour-line pt-5">
                <dt className="text-lg font-semibold text-white">{s.title}</dt>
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
