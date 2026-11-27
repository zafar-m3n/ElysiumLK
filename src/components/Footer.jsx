import { Link } from "react-router-dom";
import { company, directors, nav, telHref } from "@/data/site";
import { ownBrands } from "@/data/content";
import { FACES } from "./cube-geometry";
import { EmailText } from "@/components/EmailText";

export default function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-on-ink-soft">
      {/* The logo cube, very large and faint, bleeding off the corner. */}
      <svg viewBox="0 0 200 200" aria-hidden className="pointer-events-none absolute -bottom-40 -right-24 w-[34rem] opacity-[0.07]">
        {Object.values(FACES).map((points) => (
          <polygon key={points} points={points} fill="none" stroke="#fff" strokeWidth="1" />
        ))}
      </svg>

      <div className="container-x relative pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <img
              src="/img/logo-light-240.webp"
              srcSet="/img/logo-light-240.webp 1x, /img/logo-light-480.webp 2x"
              width="240"
              height="87"
              alt="Elysium Global Holding"
              loading="lazy"
              className="h-12 w-auto"
            />
            <p className="mt-6 max-w-sm leading-relaxed">
              Importer, distributor and brand builder for international skincare, dermatology and health brands in Sri
              Lanka, and home of D-NEX Vitamin D3 &amp; K2.
            </p>
            <Link to="/contact?topic=partnership" className="btn btn-primary mt-8">
              Partner with us
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-5">
            <h2 className="text-sm font-semibold text-white">Pages</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              {ownBrands.map((b) => (
                <li key={b.id}>
                  <Link to={b.to} className="hover:text-white">
                    {b.name} {b.product}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Directors</h2>
            <ul className="mt-4 space-y-5">
              {directors.map((d) => (
                <li key={d.id}>
                  <p className="text-white">{d.name}</p>
                  <a href={telHref(d.phone)} className="tabular block hover:text-amber">
                    {d.phone}
                  </a>
                  <a href={`mailto:${d.email}`} className="block text-[0.92rem]  hover:text-amber">
                    <EmailText email={d.email} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Office</h2>
            <address className="mt-4 not-italic leading-relaxed">
              {company.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">{company.address.countryName}</span>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>Colombo, Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
