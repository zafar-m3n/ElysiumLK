import { Link } from "react-router-dom";
import { company, directors, nav, telHref } from "@/data/site";

export default function Footer() {
  return (
    <footer className="on-orange bg-orange text-ink">
      <div className="container-x pb-10 pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-[clamp(1.9rem,1.4rem+1.6vw,2.8rem)] leading-[1.1] text-white">
              Importer, distributor and brand builder for international skincare and health brands in Sri Lanka.
            </p>
            <p className="mt-6 max-w-sm">Home of D-NEX Vitamin D3 &amp; K2. Part of a family-run Colombo group.</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-6">
            <h2 className="meta font-semibold">Pages</h2>
            <ul className="mt-4 space-y-2 text-[0.95rem]">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white">
                    {item.label === "D-NEX" ? "D-NEX Vitamin D3 & K2" : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="meta font-semibold">Directors</h2>
            <ul className="mt-4 space-y-5 text-[0.95rem]">
              {directors.map((d) => (
                <li key={d.id}>
                  <p className="font-semibold">{d.name}</p>
                  <a href={telHref(d.phone)} className="tabular block hover:text-white">
                    {d.phone}
                  </a>
                  <a href={`mailto:${d.email}`} className="block [overflow-wrap:anywhere] hover:text-white">
                    {d.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="meta font-semibold">Office</h2>
            <address className="mt-4 text-[0.95rem] not-italic">
              {company.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">{company.address.countryName}</span>
            </address>
          </div>
        </div>

        {/* The house name, set as one line across the full width. */}
        <p
          aria-hidden
          className="font-display mt-20 select-none whitespace-nowrap text-center text-[clamp(1.9rem,7.4vw,7.4rem)] leading-none tracking-[-0.03em] text-white"
        >
          Elysium Global Holding
        </p>

        <div className="mt-10 flex flex-col gap-2 border-t border-ink/25 pt-6 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>Colombo, Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
