import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PartnerBand, PhotoHero } from "@/components/Blocks";
import { divisions } from "@/data/content";

export default function Divisions() {
  return (
    <>
      <PhotoHero
        image="global-trade"
        alt="A container ship being loaded at a port, seen from above"
        title="One family group, several industries"
        lead="Elysium is part of a multi-sector, family-run group headquartered in Colombo, trading in imports and exports across several industries. Each business runs as its own company."
      />

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="font-display text-title text-ink md:col-span-5">Our businesses</h2>
          <p className="text-ink-soft md:col-span-6 md:col-start-7">
            Together our companies cover beauty and health, sanitaryware and hardware, pharmaceuticals, flavours and
            fragrances, tea and spices, and gems and jewellery. Many are built around brands we own and have grown over
            two decades.
          </p>
        </div>

        <ul className="mt-14 border-t border-ink">
          {divisions.map((d) => (
            <li key={d.entity} className="grid gap-x-12 gap-y-3 border-b border-line py-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <h3 className="font-display text-[clamp(1.6rem,1.2rem+1.3vw,2.3rem)] leading-tight text-ink">
                  {d.entity}
                </h3>
                <p className="mt-1 text-mute">{d.sector}</p>
              </div>
              <div className="md:col-span-6 md:col-start-7">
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
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 font-semibold">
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
            </li>
          ))}
        </ul>
      </section>

      <PartnerBand />
    </>
  );
}
