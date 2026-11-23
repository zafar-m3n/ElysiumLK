import { ArrowUpRight } from "lucide-react";
import Picture from "@/components/Picture";
import { PartnerBand, SectionHead } from "@/components/Blocks";
import { SocialIcon } from "@/components/SocialIcon";
import { cosrxStrategies, salesChannels } from "@/data/content";
import { cosrxSocials } from "@/data/site";
import cosrxLogo from "@/assets/cosrx.png";

export default function Cosrx() {
  return (
    <>
      <section className="container-x grid gap-12 pb-20 pt-16 sm:pt-24 md:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:self-center">
          <img src={cosrxLogo} alt="COSRX" width="494" height="102" className="h-9 w-auto mix-blend-multiply" />
          <h1 className="font-display mt-8 max-w-[15ch] text-display text-ink">COSRX in Sri Lanka: a success story</h1>
          <p className="mt-6 max-w-[54ch] text-lead text-ink-soft">
            COSRX is a Korean skincare brand and part of South Korea's Amorepacific group. Since
            2021 Elysium has been its exclusive distributor in Sri Lanka, and COSRX is now one of the country's leading
            skincare brands.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl">
            <Picture
              name="operations"
              alt="Shelves stocked with pharmacy and skincare products"
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[16/10] w-full object-cover lg:aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead title="The opportunity">
              <p>
                From 2019, Sri Lankans' interest in Korean culture grew quickly, and demand for Korean skincare followed.
                We began introducing Korean brands to local retailers and malls. COSRX gained the most traction, thanks
                to the quality and efficacy of its products and their reasonable prices.
              </p>
              <p className="mt-4">
                The market was still underpenetrated, so from 2022 we set out to grow the brand on four fronts.
              </p>
            </SectionHead>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {cosrxStrategies.map((s) => (
              <li key={s.title} className="border-b border-line py-7 first:pt-0">
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead title="Where customers find COSRX">
            <p>COSRX is sold through pharmacies and recommended by skin clinics around the country, including:</p>
          </SectionHead>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          <div>
            <h3 className="border-b-2 border-ink pb-3 font-semibold text-ink">Pharmacies</h3>
            <ul className="mt-2">
              {salesChannels.pharmacies.map((p) => (
                <li key={p} className="border-b border-line py-3 text-ink-soft">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b-2 border-ink pb-3 font-semibold text-ink">Skin clinics</h3>
            <ul className="mt-2">
              {salesChannels.clinics.map((p) => (
                <li key={p} className="border-b border-line py-3 text-ink-soft">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-harbour bg-harbour">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <h2 className="font-display text-title text-white">Follow COSRX Sri Lanka</h2>
            <p className="mt-5 text-on-harbour-soft">The channels we created and run for the brand.</p>
          </div>
          <ul className="grid gap-px self-center overflow-hidden rounded-xl bg-harbour-line sm:grid-cols-2 md:col-span-7">
            {cosrxSocials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 bg-harbour-2 p-5 transition-colors hover:bg-harbour"
                >
                  <SocialIcon name={s.icon} className="size-6 text-ember-light" />
                  <span>
                    <span className="block text-sm text-on-harbour-soft">{s.label}</span>
                    <span className="block font-semibold text-white">{s.handle}</span>
                  </span>
                  <ArrowUpRight aria-hidden size={18} className="ml-auto text-on-harbour-soft group-hover:text-white" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PartnerBand title="Your brand could be next" />
    </>
  );
}
