import { Link } from "react-router-dom";
import { BrandWall } from "@/components/BrandWall";
import { OrangeChapter, PageOpening, PartnerInvite, Reveal } from "@/components/Blocks";
import { brands } from "@/data/content";
import boxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";

export default function Brands() {
  return (
    <>
      <PageOpening
        title="The brands we bring to Sri Lanka"
        lead="International skincare and dermatology brands, registered, distributed and marketed in Sri Lanka by Elysium."
        image="kbeauty-products"
        alt="Skincare tubes, bottles and jars on an orange background"
        position="45% 50%"
      />

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-5">Partner brands</h2>
          <div className="text-ink-soft lg:col-span-6 lg:col-start-7">
            <p>
              We work with brand owners and large wholesale distributors in South Korea and beyond to meet Sri Lanka's
              growing demand for proven skincare. COSRX and Dose &amp; Co are distributed in Sri Lanka exclusively by
              Elysium.
            </p>
          </div>
        </div>
        <BrandWall className="mt-14" />

        <table className="mt-16 w-full text-left">
          <caption className="sr-only">Partner brands with their country of origin and status in Sri Lanka</caption>
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="meta py-3 font-semibold">
                Brand
              </th>
              <th scope="col" className="meta py-3 font-semibold">
                Origin
              </th>
              <th scope="col" className="meta py-3 text-right font-semibold">
                In Sri Lanka
              </th>
            </tr>
          </thead>
          <tbody>
            {brands.map((b) => (
              <tr key={b.name} className="border-b border-hair">
                <th scope="row" className="font-display-text py-4 text-xl font-normal text-ink">
                  {b.name}
                </th>
                <td className="py-4 text-ink-soft">{b.origin}</td>
                <td className={`py-4 text-right ${b.exclusive ? "font-semibold text-orange-ink" : "text-ink-soft"}`}>
                  {b.exclusive ? "Exclusive to Elysium" : "Partner brand"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <OrangeChapter className="defer-render">
        <div id="d-nex" className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(3rem,1.6rem+5vw,6.5rem)] leading-[0.98] text-white">D-NEX</h2>
            <p className="mt-8 max-w-[48ch] text-lg">
              D-NEX is Elysium's own supplement brand. D-NEX Vitamin D3 &amp; K2 combines 1,000 IU of Vitamin D3 with 45
              mcg of Vitamin K2 per capsule to support bone health and cardiovascular wellness.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/products/d-nex-vitamin-d3-k2" className="btn btn-primary">
                Discover D-NEX Vitamin D3 &amp; K2
              </Link>
              <Link to="/contact?topic=d-nex-trade" className="btn btn-secondary">
                Stock D-NEX
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal className="bg-white p-4 sm:p-6">
              <img
                src={boxBottle}
                alt="D-NEX Vitamin D3 and K2 box and bottle"
                width="1122"
                height="1402"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </OrangeChapter>

      <PartnerInvite title="Want your brand on this page?" />
    </>
  );
}
