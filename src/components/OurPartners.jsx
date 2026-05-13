import React from "react";
import RollingGallery from "@/components/ui/RollingGallery";

import cosrx from "@/assets/cosrx.png";
import jumiso from "@/assets/jumiso.png";
import numuzin from "@/assets/numbuzin.png";
import somebymi from "@/assets/somebymi.png";
import isstree from "@/assets/isstree.png";
import laneige from "@/assets/laneige.png";
import torriden from "@/assets/torriden.png";
import medicube from "@/assets/medicube.png";
import biodance from "@/assets/biodance.png";
import tocobo from "@/assets/tocobo.png";
import anua from "@/assets/anua.png";
import doseandco from "@/assets/doseandco.png";

const OurPartners = () => {
  const images = [
    cosrx,
    doseandco,
    jumiso,
    numuzin,
    somebymi,
    isstree,
    laneige,
    torriden,
    medicube,
    biodance,
    tocobo,
    anua,
  ];

  return (
    <section id="partners" className="bg-white px-6 md:px-12 lg:px-24 scroll-mt-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Our Partners and Brands</h2>
        <p className="text-gray-700 text-base max-w-3xl mx-auto leading-relaxed">
          In line with our commitment to improve awareness and provide high-quality skincare and dermatology products
          for the local market, we are on the lookout for potential partners with whom we can leverage our strengths in
          the industry and explore potential growth opportunities in the region.
        </p>
      </div>

      <RollingGallery images={images} autoplay={true} pauseOnHover={true} />
    </section>
  );
};

export default OurPartners;
