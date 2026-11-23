import { ArrowUpRight } from "lucide-react";
import Picture from "@/components/Picture";
import { DocHead, Fields, PartnerBand } from "@/components/Blocks";
import { SocialIcon } from "@/components/SocialIcon";
import { Stamp } from "@/components/Stamp";
import { cosrxStrategies, salesChannels } from "@/data/content";
import { cosrxSocials } from "@/data/site";
import cosrxLogo from "@/assets/cosrx.png";

const log = [
  {
    date: "2019",
    title: "Demand appears",
    body: "Sri Lankans' interest in Korean culture grows quickly, and demand for Korean skincare follows. We begin introducing Korean brands to local retailers and malls. COSRX gains the most traction, thanks to the quality and efficacy of its products and their reasonable prices.",
  },
  {
    date: "2021",
    title: "Exclusive partnership",
    body: "Elysium becomes the exclusive distributor of COSRX, part of South Korea's Amorepacific group, in Sri Lanka.",
  },
  {
    date: "2022",
    title: "Growth on four fronts",
    body: "The market is still underpenetrated, so we set out to grow the brand through social media, clinics, retail and regulatory approval.",
  },
];

export default function Cosrx() {
  return (
    <>
      <section className="container-x pt-8 sm:pt-10">
        <DocHead title="Case file" refText="COSRX Sri Lanka / Exclusive since 2021" />
        <div className="grid gap-12 pb-20 pt-10 lg:grid-cols-12 lg:pb-28 lg:pt-14">
          <div className="lg:col-span-7">
            <img src={cosrxLogo} alt="COSRX" width="494" height="102" className="h-9 w-auto mix-blend-multiply" />
            <h1 className="font-display mt-8 max-w-[14ch] text-display text-ink">COSRX in Sri Lanka: a success story</h1>
            <p className="mt-7 max-w-[54ch] text-lead text-ink-soft">
              How a Korean skincare brand became one of the leading skincare brands in Sri Lanka, with Elysium as its
              exclusive partner.
            </p>
            <Fields
              className="mt-10 max-w-2xl"
              cols="grid-cols-2 sm:grid-cols-3"
              items={[
                ["Brand", "COSRX"],
                ["Group", "Amorepacific"],
                ["Origin", "South Korea"],
                ["Partner since", "2021"],
                ["Status", "Exclusive distributor"],
                ["Market", "Sri Lanka"],
              ]}
            />
          </div>
          <div className="relative lg:col-span-5">
            <Picture
              name="operations"
              alt="Shelves stocked with pharmacy and skincare products"
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[16/10] w-full object-cover lg:aspect-[4/5]"
            />
            <Stamp
              top="Case file"
              bottom="Elysium Global"
              center="Success"
              sub="COSRX LK"
              rotate={-10}
              size={150}
              className="absolute -bottom-10 -left-4 w-28 sm:w-36"
            />
          </div>
        </div>
      </section>

      <section className="bg-carbon">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-title text-ink">Case log</h2>
          </div>
          <ol className="lg:col-span-8">
            {log.map((e) => (
              <li key={e.date} className="sheet mb-4 grid gap-4 p-6 sm:grid-cols-[7rem_1fr] sm:p-8">
                <p className="font-cond tabular text-4xl font-semibold leading-none text-stamp-ink">{e.date}</p>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{e.title}</h3>
                  <p className="mt-2 text-ink-soft">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 className="font-display max-w-[16ch] text-title text-ink">What we did</h2>
        <ol className="sheet mt-12 grid gap-px bg-rule sm:grid-cols-2">
          {cosrxStrategies.map((s, i) => (
            <li key={s.title} className="bg-sheet p-7 sm:p-9">
              <p className="field-label tabular">Action {String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display mt-3 text-4xl leading-none text-ink">{s.title}</h3>
              <p className="mt-4 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x grid gap-12 pb-20 md:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-title text-ink">Where customers find COSRX</h2>
          <p className="mt-5 max-w-[46ch] text-ink-soft">
            COSRX is sold through pharmacies and recommended by skin clinics around the country, including:
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {[
            ["Pharmacies", salesChannels.pharmacies],
            ["Skin clinics", salesChannels.clinics],
          ].map(([label, list]) => (
            <div key={label}>
              <h3 className="field-label border-b-[1.5px] border-ink pb-2">{label}</h3>
              <ul>
                {list.map((p) => (
                  <li key={p} className="border-b border-rule py-3 text-ink">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="on-harbour bg-harbour">
        <div className="container-x py-20 md:py-24">
          <DocHead title="Channels on file" refText="Created and run by Elysium" />
          <div className="grid gap-10 pt-10 lg:grid-cols-12">
            <h2 className="font-display text-title text-white lg:col-span-5">Follow COSRX Sri Lanka</h2>
            <ul className="grid gap-px self-center bg-harbour-rule sm:grid-cols-2 lg:col-span-7">
              {cosrxSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 bg-harbour-2 p-5 transition-colors hover:bg-harbour"
                  >
                    <SocialIcon name={s.icon} className="size-6 text-stamp-light" />
                    <span>
                      <span className="field-label block">{s.label}</span>
                      <span className="block font-semibold text-white">{s.handle}</span>
                    </span>
                    <ArrowUpRight aria-hidden size={18} className="ml-auto text-on-harbour-soft group-hover:text-white" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PartnerBand title="Your brand could be the next case file" />
    </>
  );
}
