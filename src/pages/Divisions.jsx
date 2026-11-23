import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageOpening, PartnerInvite } from "@/components/Blocks";
import { GroupDiagram } from "@/components/GroupDiagram";
import { divisions } from "@/data/content";

export default function Divisions() {
  return (
    <>
      <PageOpening
        title="One family group, several industries"
        lead="Elysium is part of a multi-sector, family-run group headquartered in Colombo, trading in imports and exports across several industries. Each business runs as its own company."
        image="global-trade"
        alt="A container ship being loaded at a port, seen from above"
      />

      <section className="bg-mist">
        <div className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-title text-ink">Our companies at a glance</h2>
            <p className="mt-6 text-lg text-ink-soft">
              Together our companies cover beauty and health, sanitaryware and hardware, pharmaceuticals, flavours and
              fragrances, tea and spices, and gems and jewellery. Many are built around brands we own and have grown over
              two decades.
            </p>
            <p className="mt-4 text-ink-soft">Choose a company to read about it.</p>
          </div>
          <div className="lg:col-span-7">
            <GroupDiagram companies={divisions} />
          </div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <ol className="grid gap-6 md:grid-cols-2">
          {divisions.map((d, i) => (
            <li
              key={d.entity}
              id={`company-${i + 1}`}
              className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-line target:ring-2 target:ring-orange sm:p-10"
            >
              <span
                aria-hidden
                className="hex absolute -right-6 -top-6 grid h-28 w-24 place-items-end justify-items-start bg-orange-wash p-7 text-2xl font-semibold text-orange-ink"
              >
                {i + 1}
              </span>
              <p className="meta">{d.sector}</p>
              <h3 className="mt-2 max-w-[18ch] text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-tight text-ink">{d.entity}</h3>
              <p className="mt-4 text-ink-soft">{d.body}</p>
              {d.links.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {d.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to} className="inline-flex rounded-full bg-mist px-4 py-2 font-medium text-ink hover:bg-orange-wash">
                          {l.label}
                        </Link>
                      ) : (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-mist px-4 py-2 font-medium text-ink hover:bg-orange-wash"
                        >
                          {l.label}
                          <ArrowUpRight aria-hidden size={15} />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      <PartnerInvite />
    </>
  );
}
