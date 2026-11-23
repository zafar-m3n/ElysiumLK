import { Mail, Phone } from "lucide-react";
import Picture from "@/components/Picture";
import { OrangeChapter, PageOpening, PartnerInvite, Reveal } from "@/components/Blocks";
import { futurePlans, story, values } from "@/data/content";
import { directors, telHref } from "@/data/site";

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

      <section className="container-x py-24 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-title text-ink">Our story</h2>
              <Reveal className="mt-12 hidden lg:block">
                <Picture
                  name="kbeauty-products"
                  alt="Skincare tubes and jars on an orange background"
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="aspect-[4/5] w-full object-cover object-[38%_50%]"
                />
              </Reveal>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {story.map((s) => (
              <li key={s.year} className="grid gap-x-10 gap-y-2 border-t border-hair py-10 last:border-b sm:grid-cols-[8rem_1fr]">
                <p className="font-display tabular text-5xl leading-none text-orange">{s.year}</p>
                <div>
                  <h3 className="font-display text-3xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <OrangeChapter className="defer-render">
        <div className="container-x grid gap-16 py-24 md:grid-cols-2 md:py-32">
          {[
            [
              "Our vision",
              "To meet the growing awareness of, and demand for, high-quality skincare and dermatology products at reasonable prices.",
            ],
            ["Our mission", "To become the partner of choice for cosmetics and dermatology products in Sri Lanka."],
          ].map(([label, text]) => (
            <div key={label}>
              <h2 className="font-semibold">{label}</h2>
              <p className="font-display mt-5 text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-[1.1] text-white">{text}</p>
            </div>
          ))}
        </div>
      </OrangeChapter>

      <section className="defer-render container-x py-24 md:py-32">
        <h2 className="font-display mx-auto max-w-[16ch] text-center text-title text-ink">What we stand for</h2>
        <dl className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="border-t border-ink pt-6 text-center sm:text-left">
              <dt className="font-display text-3xl text-ink">{v.title}</dt>
              <dd className="mt-3 text-ink-soft">{v.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="defer-render bg-pearl">
        <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">Leadership</h2>
            <p className="mt-6 max-w-[40ch] text-ink-soft">
              Elysium is led by its two directors. You can reach either of them directly.
            </p>
          </div>
          <ul className="grid gap-px self-start bg-hair sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1 2xl:grid-cols-2">
            {directors.map((d) => (
              <li key={d.id} className="bg-white p-8">
                <p className="font-display text-4xl text-ink">{d.name}</p>
                <p className="meta mt-1">{d.role}</p>
                <a href={telHref(d.phone)} className="mt-6 flex items-center gap-3 text-ink-soft hover:text-orange-ink">
                  <Phone aria-hidden size={16} strokeWidth={1.5} className="text-orange-ink" />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a
                  href={`mailto:${d.email}`}
                  className="mt-1.5 flex items-center gap-3 text-[0.95rem] text-ink-soft [overflow-wrap:anywhere] hover:text-orange-ink"
                >
                  <Mail aria-hidden size={16} strokeWidth={1.5} className="shrink-0 text-orange-ink" />
                  {d.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-5">Where we're heading</h2>
          <ul className="lg:col-span-6 lg:col-start-7">
            {futurePlans.map((p) => (
              <li key={p} className="font-display-text flex gap-5 border-t border-hair py-6 text-xl text-ink last:border-b">
                <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-orange" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PartnerInvite title="Grow with us in Sri Lanka" />
    </>
  );
}
