import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Picture from "./Picture";
import { HexFrame } from "./HexFrame";
import { directors, telHref } from "@/data/site";

// Fades a block up when it scrolls into view (see useReveal in Layout).
export function Reveal({ className = "", children }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

// Page opening: title and introduction on the left, the page's photo in a hexagon on the right,
// over a faint isometric grid.
export function PageOpening({ title, lead, children, image, alt, position = "center", imageNode }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="iso-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
      <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12">
        <div className="hero-rise lg:col-span-7">
          <h1 className="max-w-[16ch] text-display text-ink">{title}</h1>
          {lead && <p className="mt-6 max-w-[54ch] text-lead text-ink-soft">{lead}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
        {(image || imageNode) && (
          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {imageNode || (
              <HexFrame reveal={false}>
                <Picture
                  name={image}
                  alt={alt}
                  priority
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: position }}
                />
              </HexFrame>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// Closing invitation for brands, shared by most pages: the texture photo full
// width, with an orange panel cut on the isometric angle laid over it.
export function PartnerInvite({ title = "Bringing your brand to Sri Lanka?" }) {
  return (
    <section className="defer-render relative isolate overflow-hidden">
      <Picture
        name="texture-band"
        alt=""
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[30%_50%]"
      />
      <div className="container-x flex min-h-[34rem] items-center justify-end py-20">
        <div className="on-ember w-full max-w-2xl bg-ember p-8 text-white [clip-path:polygon(0_9%,100%_0,100%_100%,0_100%)] sm:p-12 sm:pt-16 lg:p-14 lg:pt-20">
          <h2 className="text-title">{title}</h2>
          <p className="mt-5 max-w-[46ch] text-lg text-white/90">
            We handle registration, distribution and marketing, and we already work with the dermatologists, clinics and
            pharmacies your customers trust. Tell us about your brand.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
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

// Partner names set as a cloud of tags around their channel.
export function ChannelCloud({ label, names, tone }) {
  return (
    <div className="rounded-3xl bg-white p-7 ring-1 ring-line sm:p-9">
      <div className="flex items-center gap-3">
        <span aria-hidden className={`hex inline-block h-6 w-5 ${tone}`} />
        <h3 className="text-2xl text-ink">{label}</h3>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2.5">
        {names.map((n) => (
          <li key={n} className="rounded-full bg-mist px-4 py-2 text-ink">
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
