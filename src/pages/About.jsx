import { Mail, Phone } from "lucide-react";
import Picture from "@/components/Picture";
import { DocHead, PartnerBand, PhotoHero, SectionHead } from "@/components/Blocks";
import { futurePlans, story, values } from "@/data/content";
import { directors, telHref } from "@/data/site";

export default function About() {
  return (
    <>
      <PhotoHero
        image="colombo"
        alt="Colombo's skyline and seafront at night"
        position="70% 50%"
        docTitle="Company logbook"
        refText="Colombo, since 2016"
        title="A Colombo company, building brands since 2016"
        lead="Elysium Global Holding grew from a regional cosmetics importer into a nationwide distributor and brand builder for international skincare and health brands."
      />

      <section className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHead title="The logbook" />
            <div className="mt-10 overflow-hidden">
              <Picture
                name="kbeauty-products"
                alt="Skincare tubes and jars on an orange background"
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-[38%_50%] lg:aspect-[4/5]"
              />
            </div>
          </div>
        </div>
        <ol className="sheet lg:col-span-8">
          <li className="hidden grid-cols-[7rem_1fr] border-b-[1.5px] border-ink px-6 py-3 sm:grid sm:px-8">
            <span className="field-label">Year</span>
            <span className="field-label">Entry</span>
          </li>
          {story.map((s) => (
            <li key={s.year} className="grid gap-x-6 border-b border-rule px-6 py-7 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:px-8">
              <p className="font-cond tabular text-4xl font-semibold leading-none text-stamp-ink">{s.year}</p>
              <div className="mt-3 sm:mt-0">
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-carbon">
        <div className="container-x py-20 md:py-28">
          <DocHead title="Statement of purpose" refText="Elysium Global Holding" />
          <div className="grid gap-12 pt-12 md:grid-cols-2 md:gap-16">
            {[
              [
                "Our vision",
                "To meet the growing awareness of, and demand for, high-quality skincare and dermatology products at reasonable prices.",
              ],
              ["Our mission", "To become the partner of choice for cosmetics and dermatology products in Sri Lanka."],
            ].map(([label, text]) => (
              <div key={label}>
                <h2 className="field-label">{label}</h2>
                <p className="font-display mt-4 text-[clamp(1.8rem,1.3rem+1.7vw,2.8rem)] leading-[1.12] text-ink">{text}</p>
              </div>
            ))}
          </div>
          <dl className="mt-16 grid gap-x-12 gap-y-10 border-t-[1.5px] border-ink pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title}>
                <dt className="font-cond text-2xl font-semibold text-ink">{v.title}</dt>
                <dd className="mt-2 text-ink-soft">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead title="Leadership">
            <p>Elysium is led by its two directors. You can reach either of them directly.</p>
          </SectionHead>
        </div>
        <ul className="grid gap-6 self-start sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-2">
          {directors.map((d) => (
            <li key={d.id} className="sheet p-7">
              <DocHead title="Director" refText="Contact on file" />
              <p className="font-display mt-6 text-4xl text-ink">{d.name}</p>
              <a href={telHref(d.phone)} className="mt-6 flex items-center gap-2.5 text-ink-soft hover:text-ink">
                <Phone aria-hidden size={16} strokeWidth={1.75} className="text-stamp-ink" />
                <span className="tabular">{d.phone}</span>
              </a>
              <a
                href={`mailto:${d.email}`}
                className="mt-1.5 flex items-center gap-2.5 text-[0.95rem] text-ink-soft [overflow-wrap:anywhere] hover:text-ink"
              >
                <Mail aria-hidden size={16} strokeWidth={1.75} className="shrink-0 text-stamp-ink" />
                {d.email}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-harbour bg-harbour">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-white">Next on the route</h2>
            <p className="mt-5 max-w-[44ch] text-on-harbour-soft">Where we are taking Elysium and our partner brands next.</p>
          </div>
          <ol className="lg:col-span-7">
            {futurePlans.map((p, i) => (
              <li key={p} className="grid grid-cols-[3rem_1fr] border-b border-harbour-rule py-5 first:border-t">
                <span className="field-value tabular !text-stamp-light">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg text-on-harbour">{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PartnerBand title="Grow with us in Sri Lanka" />
    </>
  );
}
