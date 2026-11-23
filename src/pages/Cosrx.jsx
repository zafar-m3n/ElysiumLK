import { ArrowUpRight } from "lucide-react";
import { ChannelLists, OrangeChapter, PartnerInvite, Reveal } from "@/components/Blocks";
import Picture from "@/components/Picture";
import { SocialIcon } from "@/components/SocialIcon";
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
];

export default function Cosrx() {
  return (
    <>
      <section className="container-x pb-14 pt-16 text-center sm:pt-24 md:pb-20">
        <div className="hero-rise">
          <img src={cosrxLogo} alt="COSRX" width="494" height="102" className="mx-auto h-9 w-auto mix-blend-multiply" />
          <h1 className="font-display mx-auto mt-10 max-w-[14ch] text-display text-ink">
            <span className="sr-only">COSRX: </span>A success story in Sri Lanka
          </h1>
          <p className="mx-auto mt-8 max-w-[52ch] text-lead text-ink-soft">
            How a Korean skincare brand became one of the leading skincare brands in Sri Lanka, with Elysium as its
            exclusive partner since 2021.
          </p>
        </div>
      </section>
      <div className="container-x">
        <Reveal>
          <Picture
            name="operations"
            alt="Shelves stocked with pharmacy and skincare products"
            priority
            sizes="(min-width: 1408px) 1296px, 100vw"
            className="aspect-[4/3] w-full object-cover object-[50%_30%] sm:aspect-[21/9]"
          />
        </Reveal>
      </div>

      <section className="container-x py-24 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-4">How it happened</h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {timeline.map((t) => (
              <li key={t.year} className="grid gap-x-10 gap-y-2 border-t border-hair py-10 last:border-b sm:grid-cols-[8rem_1fr]">
                <p className="font-display tabular text-5xl leading-none text-orange">{t.year}</p>
                <div>
                  <h3 className="font-display text-3xl text-ink">{t.title}</h3>
                  <p className="mt-3 text-ink-soft">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <OrangeChapter className="defer-render">
        <div className="container-x py-24 md:py-32">
          <h2 className="font-display max-w-[14ch] text-title text-white">What we did</h2>
          <ul className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {cosrxStrategies.map((s) => (
              <li key={s.title} className="border-t border-ink/30 pt-6">
                <h3 className="font-display text-[2.2rem] leading-tight">{s.title}</h3>
                <p className="mt-3 max-w-[48ch]">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </OrangeChapter>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">Where customers find COSRX</h2>
            <p className="mt-6 max-w-[46ch] text-ink-soft">
              COSRX is sold through pharmacies and recommended by skin clinics around the country, including:
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ChannelLists
              lists={[
                ["Pharmacies", salesChannels.pharmacies],
                ["Skin clinics", salesChannels.clinics],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="defer-render bg-pearl">
        <div className="container-x grid gap-12 py-24 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-title text-ink">Follow COSRX Sri Lanka</h2>
            <p className="mt-6 text-ink-soft">The channels we created and run for the brand.</p>
          </div>
          <ul className="grid gap-px self-center bg-hair sm:grid-cols-2 lg:col-span-7">
            {cosrxSocials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 bg-white p-6 transition-colors hover:bg-orange-soft"
                >
                  <SocialIcon name={s.icon} className="size-6 text-orange-ink" />
                  <span>
                    <span className="meta block">{s.label}</span>
                    <span className="block font-semibold text-ink">{s.handle}</span>
                  </span>
                  <ArrowUpRight aria-hidden size={18} className="ml-auto text-mute group-hover:text-ink" />
                  <span className="sr-only">(opens in a new tab)</span>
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
