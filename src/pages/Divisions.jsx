import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PartnerBand, PhotoHero } from "@/components/Blocks";
import { divisions } from "@/data/content";

// Each company in the group set as its own letterhead.
function Letterhead({ d, index }) {
  return (
    <li className="sheet p-6 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-ink pb-3">
        <h3 className="font-cond text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-semibold uppercase leading-none tracking-[0.06em] text-ink">
          {d.entity}
        </h3>
        <span className="field-label tabular">Group company {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="grid gap-6 pt-6 md:grid-cols-12">
        <dl className="md:col-span-4">
          <dt className="field-label">Sector</dt>
          <dd className="field-value mt-1">{d.sector}</dd>
        </dl>
        <div className="md:col-span-8">
          <p className="text-ink-soft">{d.body}</p>
          {d.links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {d.links.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className="link font-semibold">
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link inline-flex items-center gap-1 font-semibold"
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
        </div>
      </div>
    </li>
  );
}

export default function Divisions() {
  return (
    <>
      <PhotoHero
        image="global-trade"
        alt="A container ship being loaded at a port, seen from above"
        docTitle="Group register"
        refText="Headquartered in Colombo"
        title="One family group, several industries"
        lead="Elysium is part of a multi-sector, family-run group headquartered in Colombo, trading in imports and exports across several industries. Each business runs as its own company."
      />

      <section className="bg-carbon">
        <div className="container-x py-20 md:py-28">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 className="font-display text-title text-ink lg:col-span-5">Our companies</h2>
            <p className="text-ink-soft lg:col-span-6 lg:col-start-7">
              Together our companies cover beauty and health, sanitaryware and hardware, pharmaceuticals, flavours and
              fragrances, tea and spices, and gems and jewellery. Many are built around brands we own and have grown
              over two decades.
            </p>
          </div>
          <ul className="mt-14 space-y-6">
            {divisions.map((d, i) => (
              <Letterhead key={d.entity} d={d} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <PartnerBand />
    </>
  );
}
