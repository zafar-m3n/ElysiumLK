import { Mail, Phone } from "lucide-react";
import Picture from "@/components/Picture";
import { PartnerBand, PhotoHero, SectionHead } from "@/components/Blocks";
import { futurePlans, story, values } from "@/data/content";
import { directors, telHref } from "@/data/site";

export default function About() {
  return (
    <>
      <PhotoHero
        image="colombo"
        alt="Colombo's skyline and seafront at night"
        position="70% 50%"
        title="A Colombo company, building brands since 2016"
        lead="Elysium Global Holding grew from a regional cosmetics importer into a nationwide distributor and brand builder for international skincare and health brands."
      />

      <section className="container-x grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHead title="Our story" />
            <div className="mt-10 overflow-hidden rounded-xl">
              <Picture
                name="kbeauty-products"
                alt="Skincare tubes and jars on an orange background"
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="aspect-[16/10] w-full object-cover object-[38%_50%] lg:aspect-[4/5]"
              />
            </div>
          </div>
        </div>
        <ol className="lg:col-span-7 lg:col-start-6">
          {story.map((s) => (
            <li key={s.year} className="grid gap-x-8 border-t border-line py-9 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_1fr]">
              <p className="font-display tabular text-4xl leading-none text-ember-ink">{s.year}</p>
              <div className="mt-3 sm:mt-0">
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-12 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          <div>
            <h2 className="text-sm font-semibold text-mute">Our vision</h2>
            <p className="font-display mt-4 text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] leading-[1.15] text-ink">
              To meet the growing awareness of, and demand for, high-quality skincare and dermatology products at
              reasonable prices.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-mute">Our mission</h2>
            <p className="font-display mt-4 text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] leading-[1.15] text-ink">
              To become the partner of choice for cosmetics and dermatology products in Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionHead title="What we stand for" />
        <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="border-t-2 border-ink pt-5">
              <dt className="text-lg font-semibold text-ink">{v.title}</dt>
              <dd className="mt-2 text-ink-soft">{v.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-14 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <SectionHead title="Leadership">
              <p>Elysium is led by its two directors. You can reach either of them directly.</p>
            </SectionHead>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2 md:col-span-7 md:grid-cols-1 xl:grid-cols-2">
            {directors.map((d) => (
              <li key={d.id} className="bg-porcelain p-7">
                <p className="font-display text-3xl text-ink">{d.name}</p>
                <p className="mt-1 text-mute">{d.role}</p>
                <a href={telHref(d.phone)} className="mt-6 flex items-center gap-2.5 text-ink-soft hover:text-ink">
                  <Phone aria-hidden size={16} strokeWidth={1.75} className="text-ember-ink" />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a
                  href={`mailto:${d.email}`}
                  className="mt-1.5 flex items-center gap-2.5 text-[0.95rem] text-ink-soft [overflow-wrap:anywhere] hover:text-ink"
                >
                  <Mail aria-hidden size={16} strokeWidth={1.75} className="shrink-0 text-ember-ink" />
                  {d.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <SectionHead title="Where we're heading" />
        </div>
        <ul className="md:col-span-7">
          {futurePlans.map((p) => (
            <li key={p} className="border-b border-line py-5 text-lg text-ink first:pt-0">
              {p}
            </li>
          ))}
        </ul>
      </section>

      <PartnerBand title="Grow with us in Sri Lanka" />
    </>
  );
}
