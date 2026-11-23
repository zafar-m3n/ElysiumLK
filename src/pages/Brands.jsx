import { Link } from "react-router-dom";
import Picture from "@/components/Picture";
import { DocHead, Fields, PartnerBand } from "@/components/Blocks";
import { Register } from "@/components/Register";
import { StampTag } from "@/components/Stamp";
import dnexBoxBottle from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";

export default function Brands() {
  return (
    <>
      <section className="container-x pt-8 sm:pt-10">
        <DocHead title="Consignment register" refText="Partner brands in Sri Lanka" />
        <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:items-end lg:pt-14">
          <h1 className="font-display text-display text-ink lg:col-span-8">Brands we bring to Sri Lanka</h1>
          <p className="max-w-[46ch] text-lead text-ink-soft lg:col-span-4 lg:pb-3">
            International skincare and dermatology brands, registered, distributed and marketed by Elysium.
          </p>
        </div>
        <div className="mt-12 overflow-hidden bg-stamp lg:mt-16">
          <Picture
            name="kbeauty-products"
            alt="Skincare tubes, bottles and jars on an orange background"
            priority
            sizes="(min-width: 1344px) 1248px, 100vw"
            className="aspect-[4/3] w-full object-cover object-[45%_50%] sm:aspect-[21/9]"
          />
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-title text-ink lg:col-span-5">On the register</h2>
          <div className="text-ink-soft lg:col-span-6 lg:col-start-7">
            <p>
              We work with brand owners and large wholesale distributors in South Korea and beyond to meet Sri Lanka's
              growing demand for proven skincare. Brands marked{" "}
              <StampTag rotate={-3} className="mx-1 !text-[0.8rem]">
                Exclusive
              </StampTag>{" "}
              are distributed in Sri Lanka only by Elysium.
            </p>
          </div>
        </div>
        <Register className="mt-12" />
      </section>

      <section id="d-nex" className="bg-carbon">
        <div className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <DocHead title="Own brand" refText="Brand owner: Elysium Global Holding" />
            <h2 className="font-display mt-10 text-title text-ink">D-NEX</h2>
            <p className="mt-5 max-w-[52ch] text-ink-soft">
              D-NEX is Elysium's in-house supplement brand. D-NEX Vitamin D3 &amp; K2 combines 1,000 IU of Vitamin D3
              with 45 mcg of Vitamin K2 per capsule to support bone health and cardiovascular wellness.
            </p>
            <Fields
              className="mt-8 max-w-lg"
              items={[
                ["Product", "Vitamin D3 & K2"],
                ["Pack", "120 capsules"],
              ]}
            />
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/products/d-nex-vitamin-d3-k2" className="btn btn-primary">
                About D-NEX Vitamin D3 &amp; K2
              </Link>
              <Link to="/contact?topic=d-nex-trade" className="btn btn-secondary">
                Stock D-NEX
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <img
              src={dnexBoxBottle}
              alt="D-NEX Vitamin D3 and K2 box and bottle"
              width="1122"
              height="1402"
              loading="lazy"
              className="sheet mx-auto aspect-[4/5] w-full max-w-md object-cover"
            />
          </div>
        </div>
      </section>

      <PartnerBand title="Want your brand on this register?" />
    </>
  );
}
