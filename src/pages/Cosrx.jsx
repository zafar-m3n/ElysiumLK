import { ChannelCloud, PageOpening, PartnerInvite } from "@/components/Blocks";
import { HexFrame } from "@/components/HexFrame";
import { Honeycomb } from "@/components/Honeycomb";
import Picture from "@/components/Picture";
import { SocialIcon } from "@/components/SocialIcon";
import { Timeline } from "@/components/Timeline";
import { cosrxStrategies, salesChannels } from "@/data/content";
import { cosrxSocials } from "@/data/site";
import cosrxLogo from "@/assets/cosrx.png";

const timeline = [
  {
    year: "2019",
    title: "Demand appears",
    body: "Sri Lankans' interest in Korean culture grows quickly, and demand for Korean skincare follows. We begin introducing Korean brands to local retailers and malls. COSRX gains the most traction, thanks to the quality and efficacy of its products and their reasonable prices.",
  },
  {
    year: "2021",
    title: "Exclusive partnership",
    body: "Elysium becomes the exclusive distributor of COSRX, part of South Korea's Amorepacific group, in Sri Lanka.",
  },
  {
    year: "2022",
    title: "Growth on four fronts",
    body: "The market is still underpenetrated, so we set out to grow the brand through social media, clinics, retail and regulatory approval.",
  },
  {
    year: "Now",
    title: "A leading brand",
    body: "COSRX is now one of the leading skincare brands in Sri Lanka, sold through pharmacies and recommended by skin clinics around the country.",
  },
];

export default function Cosrx() {
  return (
    <>
      <PageOpening
        title={
          <>
            <img src={cosrxLogo} alt="COSRX" width="494" height="102" className="mb-6 block h-9 w-auto" />
            <span className="block">A success story in Sri Lanka</span>
          </>
        }
        lead="How a Korean skincare brand became one of the leading skincare brands in Sri Lanka, with Elysium as its exclusive partner since 2021."
        imageNode={
          <HexFrame reveal={false}>
            <Picture
              name="operations"
              alt="Shelves stocked with pharmacy and skincare products"
              priority
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="h-full w-full object-cover"
            />
          </HexFrame>
        }
      />

      <section className="bg-mist">
        <div className="container-x py-24 md:py-32">
          <h2 className="mx-auto max-w-[16ch] text-center text-title text-ink">How it happened</h2>
          <div className="mt-16">
            <Timeline entries={timeline} />
          </div>
        </div>
      </section>

      <section className="defer-render on-ember facet-top bg-ember pt-16 text-white md:pt-24">
        <div className="container-x pb-24 md:pb-32">
          <h2 className="mx-auto max-w-[16ch] text-center text-title">What we did</h2>
          <Honeycomb tone="ember" className="mt-16" items={cosrxStrategies} />
        </div>
      </section>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[16ch] text-title text-ink lg:col-span-6">Where customers find COSRX</h2>
          <p className="text-lg text-ink-soft lg:col-span-5 lg:col-start-8">
            COSRX is sold through pharmacies and recommended by skin clinics around the country, including:
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <ChannelCloud label="Pharmacies" names={salesChannels.pharmacies} tone="bg-amber" />
          <ChannelCloud label="Skin clinics" names={salesChannels.clinics} tone="bg-orange" />
        </div>
      </section>

      <section className="defer-render bg-mist">
        <div className="container-x grid gap-12 py-24 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="text-title text-ink">Follow COSRX Sri Lanka</h2>
            <p className="mt-5 text-lg text-ink-soft">The channels we created and run for the brand.</p>
          </div>
          <ul className="flex flex-wrap justify-center gap-2 lg:col-span-7 lg:justify-end">
            {cosrxSocials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hex group grid aspect-[1/1.1547] w-32 place-items-center bg-white p-3 text-center transition-colors hover:bg-ember sm:w-36"
                >
                  <span>
                    <SocialIcon name={s.icon} className="mx-auto size-7 text-orange-ink group-hover:text-white" />
                    <span className="mt-2 block text-sm text-mute group-hover:text-white">{s.label}</span>
                    <span className="block text-[0.74rem] font-semibold leading-tight text-ink [overflow-wrap:anywhere] group-hover:text-white">
                      {s.handle}
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PartnerInvite title="Your brand could be next" />
    </>
  );
}
