import React from "react";
import AnimatedContent from "@/components/ui/AnimatedContent";
import worldMap from "@/assets/worldmap.avif";

const OurDivisions = () => {
  return (
    <section id="divisions" className="relative bg-white scroll-mt-28 overflow-x-clip">
      <div
        className="absolute inset-0 z-0 opacity-10 bg-no-repeat bg-contain bg-center"
        style={{ backgroundImage: `url(${worldMap})` }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:justify-between items-center gap-16">
        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse={true}
          config={{ tension: 60, friction: 30 }}
          initialOpacity={0.0}
          animateOpacity
          scale={1.0}
          threshold={0.1}
        >
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Divisions</h2>
            <p className="text-gray-700 text-base leading-relaxed max-w-xl">
              We are a multi-sector, family-run business headquartered in Colombo, Sri Lanka, involved in export and
              import operations with exposure to sanitaryware and hardware, pharmaceuticals, flavors and fragrances,
              tea, spices, and gem and jewellery. Each of these businesses are run under a separate entity.
            </p>
          </div>
        </AnimatedContent>
        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse={false}
          config={{ tension: 60, friction: 30 }}
          initialOpacity={0.0}
          animateOpacity
          scale={1.0}
          threshold={0.1}
        >
          <div className="flex-1 bg-white p-6 rounded-xl border border-gray-200 shadow-md max-w-lg">
            <h4 className="text-sm font-semibold uppercase text-orange-600 tracking-wide mb-1">
              Sanitaryware and Hardware
            </h4>
            <h3 className="text-md font-bold text-gray-900 mb-4">REVOLVE TEC (PVT) LTD</h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              Our sanitaryware, hardware, and tea and spice businesses are largely centered around our owned brands,
              which we have built up over the past 20 years.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Exclusive distribution partner for Inoxstyle – Italy{" "}
              <a
                href="https://www.inoxstyle.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                (www.inoxstyle.com)
              </a>
            </p>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default OurDivisions;
