import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { PartnerBand } from "@/components/Blocks";
import { BrandWall } from "@/components/BrandWall";
import dnexBoxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";

export default function Brands() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ember">
        <Picture
          name="kbeauty-products"
          alt="Skincare tubes, bottles and jars on an orange background"
          priority
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_50%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,24,26,0.82),rgba(20,24,26,0.35)_55%,transparent)]"
        />
        <div className="on-harbour container-x flex min-h-[28rem] flex-col justify-end pb-12 pt-40 sm:min-h-[36rem] sm:pb-16">
          <h1 className="font-display max-w-[14ch] text-display text-white">Brands we bring to Sri Lanka</h1>
          <p className="mt-5 max-w-[54ch] text-lead text-on-harbour">
            International skincare and dermatology brands, registered, distributed and marketed by Elysium.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="font-display text-title text-ink md:col-span-5">Partner brands</h2>
          <p className="text-ink-soft md:col-span-6 md:col-start-7">
            We work with brand owners and large wholesale distributors in South Korea and beyond to meet Sri Lanka's
            growing demand for proven skincare. COSRX and Dose &amp; Co are distributed in Sri Lanka exclusively by
            Elysium.
          </p>
        </div>
        <BrandWall className="mt-12" />
      </section>

      <section id="d-nex" className="border-y border-line bg-white">
        <div className="container-x grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="order-2 md:order-1 md:col-span-6">
            <h2 className="font-display text-title text-ink">Our own brand: D-NEX</h2>
            <p className="mt-5 max-w-[52ch] text-ink-soft">
              D-NEX is Elysium's in-house supplement brand. D-NEX Vitamin D3 &amp; K2 combines
              1,000 IU of Vitamin D3 with 45 mcg of Vitamin K2 per capsule to support bone health and cardiovascular
              wellness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products/d-nex-vitamin-d3-k2" className="btn btn-primary">
                About D-NEX Vitamin D3 &amp; K2
              </Link>
              <Link to="/contact?topic=d-nex" className="btn btn-secondary">
                Stock D-NEX
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2 md:col-span-5 md:col-start-8">
            <img
              src={dnexBoxBottle}
              alt="D-NEX Vitamin D3 and K2 box and bottle"
              width="1122"
              height="1402"
              loading="lazy"
              className="mx-auto aspect-[4/5] w-full max-w-md rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      <PartnerBand title="Want your brand on this page?" />
    </>
  );
}
