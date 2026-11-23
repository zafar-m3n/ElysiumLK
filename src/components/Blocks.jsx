import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Picture from "./Picture";
import { Stamp } from "./Stamp";
import { directors, telHref } from "@/data/site";

// Document header row: title on the left, reference on the right.
export function DocHead({ title, refText, className = "" }) {
  return (
    <div className={`doc-head ${className}`}>
      <span>{title}</span>
      {refText && <span className="ref tabular">{refText}</span>}
    </div>
  );
}

// A ruled grid of label/value fields, like the body of a manifest.
export function Fields({ items, cols = "sm:grid-cols-2", className = "" }) {
  return (
    <dl className={`grid grid-cols-1 ${cols} ${className}`}>
      {items.map(([label, value]) => (
        <div key={label} className="border-b border-rule py-3 pr-4">
          <dt className="field-label">{label}</dt>
          <dd className="field-value mt-1 tabular">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Text-led page opening set as the first page of a document.
export function DocOpening({ docTitle, refText, title, lead, aside, children }) {
  return (
    <section className="container-x pb-14 pt-10 sm:pt-14 md:pb-20">
      <DocHead title={docTitle} refText={refText} />
      <div className="grid gap-10 pt-12 lg:grid-cols-12 lg:pt-16">
        <div className={aside ? "lg:col-span-8" : "lg:col-span-10"}>
          <h1 className="font-display text-display text-ink">{title}</h1>
          {lead && <p className="mt-7 max-w-[58ch] text-lead text-ink-soft">{lead}</p>}
          {children}
        </div>
        {aside && <div className="lg:col-span-4 lg:pt-4">{aside}</div>}
      </div>
    </section>
  );
}

export function PageIntro(props) {
  return <DocOpening docTitle="Elysium Global Holding" {...props} />;
}

// Full-bleed photo with the title set over a darkened lower edge and a document head on top.
export function PhotoHero({ image, alt, docTitle, refText, title, lead, position = "center", children }) {
  return (
    <section className="on-harbour relative isolate overflow-hidden bg-harbour">
      <Picture
        name={image}
        alt={alt}
        priority
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(14,24,28,0.9)_0%,rgba(14,24,28,0.55)_50%,rgba(14,24,28,0.35)_100%)]"
      />
      <div className="container-x flex min-h-[30rem] flex-col pb-12 pt-8 sm:min-h-[38rem] sm:pb-16">
        {docTitle && <DocHead title={docTitle} refText={refText} />}
        <div className="mt-auto pt-28">
          <h1 className="font-display max-w-[15ch] text-display text-white">{title}</h1>
          {lead && <p className="mt-6 max-w-[56ch] text-lead text-on-harbour">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

// Section heading. `note` sits in the margin as a document annotation.
export function SectionHead({ title, children, className = "" }) {
  return (
    <div className={className}>
      <h2 className="font-display max-w-[18ch] text-title text-ink">{title}</h2>
      {children && <div className="mt-5 max-w-[58ch] text-ink-soft">{children}</div>}
    </div>
  );
}

// Closing invitation for brands, shared by several pages: an intake slip.
export function PartnerBand({ title = "Bringing your brand to Sri Lanka?", stamp = false }) {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid overflow-hidden sheet lg:grid-cols-12">
        <div className="relative min-h-64 lg:col-span-5 lg:min-h-full">
          <Picture
            name="texture-band"
            alt="Skincare gel and cream textures"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="p-7 sm:p-12 lg:col-span-7 lg:p-14">
          <DocHead title="Partner intake" refText="Elysium Global Holding, Colombo" />
          <div className="mt-10 flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="font-display max-w-[14ch] text-title text-ink">{title}</h2>
              <p className="mt-5 max-w-[46ch] text-ink-soft">
                We handle registration, distribution and marketing, and we already work with the dermatologists, clinics
                and pharmacies your customers trust. Tell us about your brand.
              </p>
            </div>
            {stamp && (
            <Stamp
              top="Elysium Global"
              bottom="Colombo, Sri Lanka"
              center="Partner"
              sub="Since 2016"
              rotate={10}
              size={132}
              className="hidden sm:block"
            />
            )}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/contact?topic=partnership" className="btn btn-primary">
              Start a partnership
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
