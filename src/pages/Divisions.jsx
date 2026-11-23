import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageOpening, PartnerInvite } from "@/components/Blocks";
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

      <section className="container-x py-24 md:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-5">Our companies</h2>
          <p className="text-ink-soft lg:col-span-6 lg:col-start-7">
            Together our companies cover beauty and health, sanitaryware and hardware, pharmaceuticals, flavours and
            fragrances, tea and spices, and gems and jewellery. Many are built around brands we own and have grown over two
            decades.
          </p>
        </div>

        <ol className="mt-16 border-t border-ink">
          {divisions.map((d, i) => (
            <li key={d.entity} className="group grid gap-x-12 gap-y-4 border-b border-hair py-12 lg:grid-cols-12">
              <span aria-hidden className="font-display tabular text-5xl leading-none text-orange lg:col-span-1">
                {i + 1}
              </span>
              <div className="lg:col-span-5">
                <h3 className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)] leading-tight text-ink transition-colors group-hover:text-orange-ink">
                  {d.entity}
                </h3>
                <p className="meta mt-2">{d.sector}</p>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <p className="text-ink-soft">{d.body}</p>
                {d.links.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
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
            </li>
          ))}
        </ol>
      </section>

      <PartnerInvite />
    </>
  );
}
