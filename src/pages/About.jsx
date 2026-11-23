import { Lightbulb, Mail, Phone, Scale, ShieldCheck, HandHeart } from "lucide-react";
import { PageOpening, PartnerInvite } from "@/components/Blocks";
import { CubeMark } from "@/components/Cube";
import { Honeycomb } from "@/components/Honeycomb";
import { Timeline } from "@/components/Timeline";
import { futurePlans, story, values } from "@/data/content";
import { directors, telHref } from "@/data/site";
import { EmailText } from "@/components/EmailText";

const valueIcons = [Lightbulb, ShieldCheck, HandHeart, Scale];

export default function About() {
  return (
    <>
      <PageOpening
        title="A Colombo company, building brands since 2016"
        lead="Elysium Global Holding grew from a regional cosmetics importer into a nationwide distributor and brand builder for international skincare and health brands."
        image="colombo"
        alt="Colombo's skyline and seafront at night"
        position="70% 50%"
      />

      <section className="bg-mist">
        <div className="container-x py-24 md:py-32">
          <h2 className="mx-auto max-w-[16ch] text-center text-title text-ink">Our story</h2>
          <div className="mt-16">
            <Timeline entries={story} />
          </div>
        </div>
      </section>

      {/* Vision and mission, split by the cube. */}
      <section className="defer-render on-ember facet-top bg-ember pt-16 text-white md:pt-24">
        <div className="container-x grid items-center gap-12 pb-24 md:pb-32 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
          <div>
            <h2 className="font-semibold text-amber">Our vision</h2>
            <p className="mt-4 text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] font-semibold leading-snug tracking-tight">
              To meet the growing awareness of, and demand for, high-quality skincare and dermatology products at
              reasonable prices.
            </p>
          </div>
          <CubeMark className="mx-auto size-20 lg:size-28" />
          <div>
            <h2 className="font-semibold text-amber">Our mission</h2>
            <p className="mt-4 text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] font-semibold leading-snug tracking-tight">
              To become the partner of choice for cosmetics and dermatology products in Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      <section className="defer-render container-x py-24 md:py-32">
        <h2 className="mx-auto max-w-[16ch] text-center text-title text-ink">What we stand for</h2>
        <Honeycomb
          tone="mist"
          className="mt-16"
          items={values.map((v, i) => {
            const Icon = valueIcons[i];
            return { ...v, icon: <Icon aria-hidden size={30} strokeWidth={1.5} className="text-orange-ink" /> };
          })}
        />
      </section>

      <section className="defer-render bg-mist">
        <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h2 className="text-title text-ink">Leadership</h2>
            <p className="mt-5 text-lg text-ink-soft">Elysium is led by its two directors. You can reach either of them directly.</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {directors.map((d) => (
              <li key={d.id} className="flex flex-col items-center rounded-3xl bg-white p-8 text-center ring-1 ring-line">
                <span className="hex grid aspect-[1/1.1547] w-24 place-items-center bg-orange text-2xl font-semibold text-ink">
                  {d.initials}
                </span>
                <p className="mt-5 text-2xl font-semibold text-ink">{d.name}</p>
                <p className="meta">{d.role}</p>
                <a href={telHref(d.phone)} className="mt-5 inline-flex items-center gap-2.5 text-ink-soft hover:text-orange-ink">
                  <Phone aria-hidden size={16} strokeWidth={1.75} className="text-orange-ink" />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a
                  href={`mailto:${d.email}`}
                  className="mt-1 inline-flex items-center gap-2.5 text-[0.95rem] text-ink-soft  hover:text-orange-ink"
                >
                  <Mail aria-hidden size={16} strokeWidth={1.75} className="shrink-0 text-orange-ink" />
                  <EmailText email={d.email} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <h2 className="text-title text-ink lg:col-span-4">Where we're heading</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {futurePlans.map((p, i) => (
              <li key={p} className="flex gap-4 rounded-2xl bg-mist p-6">
                <span className="hex grid h-11 w-10 shrink-0 place-items-center bg-amber font-semibold text-ink">{i + 1}</span>
                <span className="self-center text-lg text-ink">{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PartnerInvite title="Grow with us in Sri Lanka" />
    </>
  );
}
