import { Link } from "react-router-dom";
import { Award, Handshake, Landmark, ShieldCheck } from "lucide-react";
import { ChannelCloud, PageOpening, PartnerInvite } from "@/components/Blocks";
import { Honeycomb } from "@/components/Honeycomb";
import { Staircase } from "@/components/Staircase";
import { process, salesChannels, strengths } from "@/data/content";

const strengthIcons = [ShieldCheck, Landmark, Handshake, Award];

export default function Services() {
  return (
    <>
      <PageOpening
        title="Everything a brand needs to sell in Sri Lanka"
        lead="We take international beauty and health brands from regulatory approval to nationwide sales, then keep building demand. One partner, accountable for the whole journey."
        image="operations"
        alt="Shelves stocked with pharmacy and skincare products"
        position="50% 40%"
      >
        <Link to="/contact?topic=partnership" className="btn btn-primary">
          Partner with us
        </Link>
        <Link to="/cosrx-success-story" className="btn btn-secondary">
          See it in practice: COSRX
        </Link>
      </PageOpening>

      <section className="bg-mist">
        <div className="container-x py-24 md:py-32">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="max-w-[16ch] text-title text-ink lg:col-span-7">Five steps from registration to recommendation</h2>
            <p className="text-lg text-ink-soft lg:col-span-4 lg:col-start-9">
              Each step builds on the last, and we handle all five. Choose a step to see what it involves.
            </p>
          </div>
          <div className="mt-14">
            <Staircase steps={process} />
          </div>
        </div>
      </section>

      <section className="defer-render on-ember facet-top bg-ember pt-16 text-white md:pt-24">
        <div className="container-x pb-24 md:pb-32">
          <h2 className="mx-auto max-w-[16ch] text-center text-title">Why brands choose Elysium</h2>
          <Honeycomb
            tone="ember"
            className="mt-16"
            items={strengths.map((s, i) => {
              const Icon = strengthIcons[i];
              return { ...s, icon: <Icon aria-hidden size={30} strokeWidth={1.5} className="text-amber" /> };
            })}
          />
        </div>
      </section>

      <section className="defer-render container-x py-24 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[16ch] text-title text-ink lg:col-span-6">Where your products will be sold</h2>
          <p className="text-lg text-ink-soft lg:col-span-5 lg:col-start-8">
            Through pharmacies, skin clinics, hospitals, malls, e-commerce platforms and online pharmacies. Some of the
            partners we already supply:
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <ChannelCloud label="Pharmacies" names={salesChannels.pharmacies} tone="bg-amber" />
          <ChannelCloud label="Skin clinics" names={salesChannels.clinics} tone="bg-orange" />
        </div>
      </section>

      <PartnerInvite />
    </>
  );
}
