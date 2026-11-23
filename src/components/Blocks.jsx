import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Picture from "./Picture";
import { directors, telHref } from "@/data/site";

// A photo that unveils from its lower edge when it scrolls into view (see useReveal).
export function Reveal({ className = "", children }) {
  return <div className={`reveal overflow-hidden ${className}`}>{children}</div>;
}

// Page opening: large centred title and introduction, then the page's photo.
export function PageOpening({ title, lead, children, image, alt, position = "center", ratio = "aspect-[4/3] sm:aspect-[21/9]" }) {
  return (
    <>
      <section className="container-x pb-14 pt-16 text-center sm:pt-24 md:pb-20">
        <div className="hero-rise">
          <h1 className="font-display mx-auto max-w-[16ch] text-display text-ink">{title}</h1>
          {lead && <p className="mx-auto mt-8 max-w-[52ch] text-lead text-ink-soft">{lead}</p>}
          {children && <div className="mt-10 flex flex-wrap justify-center gap-3">{children}</div>}
        </div>
      </section>
      {image && (
        <div className="container-x">
          <Reveal>
            <Picture
              name={image}
              alt={alt}
              priority
              sizes="(min-width: 1408px) 1296px, 100vw"
              className={`${ratio} w-full object-cover`}
              style={{ objectPosition: position }}
            />
          </Reveal>
        </div>
      )}
    </>
  );
}

// Section heading with an optional introduction beside it.
export function SectionHead({ title, children, className = "", center = false }) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <h2 className={`font-display max-w-[18ch] text-title text-ink ${center ? "mx-auto" : ""}`}>{title}</h2>
      {children && (
        <div className={`mt-6 max-w-[56ch] text-ink-soft ${center ? "mx-auto" : ""}`}>{children}</div>
      )}
    </div>
  );
}

// A full orange chapter: the house colour taking over a section.
export function OrangeChapter({ children, className = "" }) {
  return <section className={`on-orange bg-orange text-ink ${className}`}>{children}</section>;
}

// Closing invitation for brands, shared by most pages.
export function PartnerInvite({ title = "Bringing your brand to Sri Lanka?" }) {
  return (
    <section className="defer-render container-x py-24 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <Picture
              name="texture-band"
              alt="Skincare gel and cream textures"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="font-display text-title text-ink">{title}</h2>
          <p className="mt-6 max-w-[46ch] text-ink-soft">
            We handle registration, distribution and marketing, and we already work with the dermatologists, clinics and
            pharmacies your customers trust. Tell us about your brand.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/contact?topic=partnership" className="btn btn-primary">
              Partner with us
            </Link>
            <a href={telHref(directors[0].phone)} className="btn btn-secondary">
              <Phone aria-hidden size={16} strokeWidth={1.5} />
              Call {directors[0].name.split(" ")[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Two-column list of sales channels.
export function ChannelLists({ lists }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {lists.map(([label, list]) => (
        <div key={label}>
          <h3 className="border-b border-ink pb-3 font-semibold text-ink">{label}</h3>
          <ul>
            {list.map((p) => (
              <li key={p} className="font-display-text border-b border-hair py-3 text-lg text-ink">
                {p}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
