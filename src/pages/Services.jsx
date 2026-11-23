import { Link } from "react-router-dom";
import { ChannelLists, OrangeChapter, PageOpening, PartnerInvite } from "@/components/Blocks";
import { process, salesChannels, strengths } from "@/data/content";

export default function Services() {
  return (
    <>
      <PageOpening
        title="Everything a brand needs to sell in Sri Lanka"
        lead="We take international beauty and health brands from regulatory approval to nationwide sales, then keep building demand. One partner, accountable for the whole journey."
        image="operations"
        alt="Shelves stocked with pharmacy and skincare products"
        position="50% 40%"
      >
        <Link to="/contact?topic=partnership" className="btn btn-primary">
          Partner with us
        </Link>
        <Link to="/cosrx-success-story" className="btn btn-secondary">
          See it in practice: COSRX
        </Link>
      </PageOpening>

      <section className="container-x py-24 md:py-36">
        <h2 className="font-display mx-auto max-w-[18ch] text-center text-title text-ink">How we take a brand to market</h2>
        <ol className="mx-auto mt-16 max-w-5xl">
          {process.map((step, i) => (
            <li
              key={step.title}
              className="group grid gap-x-10 gap-y-3 border-t border-hair py-10 transition-colors last:border-b sm:grid-cols-[7rem_1fr_1.3fr] sm:items-baseline"
            >
              <span aria-hidden className="font-display tabular text-6xl leading-none text-orange">
                {i + 1}
              </span>
              <h3 className="font-display text-[2.1rem] leading-tight text-ink">{step.title}</h3>
              <p className="text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <OrangeChapter className="defer-render">
        <div className="container-x py-24 md:py-32">
          <h2 className="font-display max-w-[16ch] text-title text-white">Why brands choose Elysium</h2>
          <dl className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((s) => (
              <div key={s.title} className="border-t border-ink/30 pt-6">
                <dt className="font-display text-3xl leading-tight">{s.title}</dt>
                <dd className="mt-3">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </OrangeChapter>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">Where your products will be sold</h2>
            <p className="mt-6 max-w-[46ch] text-ink-soft">
              Our products reach customers through pharmacies, skin clinics, hospitals, malls, e-commerce platforms and
              online pharmacies. Some of the partners we already supply:
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ChannelLists
              lists={[
                ["Pharmacies", salesChannels.pharmacies],
                ["Skin clinics", salesChannels.clinics],
              ]}
            />
          </div>
        </div>
      </section>

      <PartnerInvite />
    </>
  );
}
