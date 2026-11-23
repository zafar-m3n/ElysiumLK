import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Picture from "./Picture";
import { directors, telHref } from "@/data/site";

// Text-led page opening, for pages without a hero photo.
export function PageIntro({ title, lead, children }) {
  return (
    <section className="container-x pb-14 pt-16 sm:pt-24 md:pb-20">
      <h1 className="font-display max-w-[18ch] text-display text-ink">{title}</h1>
      {lead && <p className="mt-6 max-w-[58ch] text-lead text-ink-soft">{lead}</p>}
      {children}
    </section>
  );
}

// Full-bleed photo with the page title set over a darkened lower edge.
export function PhotoHero({ image, alt, title, lead, position = "center", children }) {
  return (
    <section className="relative isolate overflow-hidden bg-harbour">
      <Picture
        name={image}
        alt={alt}
        priority
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(16,26,29,0.88)_0%,rgba(16,26,29,0.55)_45%,rgba(16,26,29,0.15)_100%)]"
      />
      <div className="on-harbour container-x flex min-h-[26rem] flex-col justify-end pb-12 pt-40 sm:min-h-[34rem] sm:pb-16">
        <h1 className="font-display max-w-[16ch] text-display text-white">{title}</h1>
        {lead && <p className="mt-5 max-w-[56ch] text-lead text-on-harbour">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

// Section heading used across pages.
export function SectionHead({ title, children, className = "" }) {
  return (
    <div className={className}>
      <h2 className="font-display max-w-[20ch] text-title text-ink">{title}</h2>
      {children && <div className="mt-5 max-w-[60ch] text-ink-soft">{children}</div>}
    </div>
  );
}

// Closing invitation for brands, shared by several pages.
export function PartnerBand({ title = "Bringing your brand to Sri Lanka?" }) {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid overflow-hidden rounded-2xl bg-white ring-1 ring-line md:grid-cols-2">
        <div className="relative min-h-60 md:min-h-full">
          <Picture
            name="texture-band"
            alt="Skincare gel and cream textures"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <h2 className="font-display text-title text-ink">{title}</h2>
          <p className="mt-5 max-w-[46ch] text-ink-soft">
            We handle registration, distribution and marketing, and we already work with the dermatologists, clinics and
            pharmacies your customers trust. Tell us about your brand.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/contact?topic=partnership" className="btn btn-primary">
              Partner with us
            </Link>
            <a href={telHref(directors[0].phone)} className="btn btn-secondary">
              <Phone aria-hidden size={17} strokeWidth={1.75} />
              Call {directors[0].name.split(" ")[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
