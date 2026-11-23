import { Link } from "react-router-dom";
import { company, directors, nav, telHref } from "@/data/site";
import { Stamp } from "./Stamp";

export default function Footer() {
  return (
    <footer className="on-harbour bg-harbour text-on-harbour-soft">
      <div className="container-x pb-10 pt-16 md:pt-20">
        <div className="doc-head">
          <span>{company.legalName}</span>
          <span className="ref">Colombo, Sri Lanka</span>
        </div>

        <div className="grid gap-12 pt-12 md:grid-cols-12">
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
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
              Importer, distributor and brand builder for international skincare, dermatology and health brands in Sri
              Lanka, and home of D-NEX Vitamin D3 &amp; K2.
            </p>
            <Stamp
              top="Registered in"
              bottom="Since 2016"
              center="Colombo"
              sub="Sri Lanka"
              rotate={-12}
              size={120}
              className="mt-10 !text-stamp-light"
            />
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="field-label">Pages</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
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
              <li>
                <Link to="/products/d-nex-vitamin-d3-k2" className="hover:text-white">
                  D-NEX Vitamin D3 &amp; K2
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="field-label">Directors</h2>
            <ul className="mt-4 space-y-5 text-[0.95rem]">
              {directors.map((d) => (
                <li key={d.id}>
                  <p className="text-on-harbour">{d.name}</p>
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

          <div className="md:col-span-3">
            <h2 className="field-label">Office</h2>
            <address className="mt-4 text-[0.95rem] not-italic leading-relaxed">
              {company.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">{company.address.countryName}</span>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-harbour-rule pt-6 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>From Seoul to the shelf, since {company.founded}.</p>
        </div>
      </div>
    </footer>
  );
}
