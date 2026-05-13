import React from "react";
import AnimatedContent from "@/components/ui/AnimatedContent";
import Icon from "@/components/ui/Icon";

const services = [
  {
    title: "NMRA Certification",
    description:
      "We work with the National Medicines Regulatory Authority to register partner brands, ensuring safety, quality, and regulatory compliance for local distribution.",
    icon: "mdi:check-decagram",
  },
  {
    title: "Financial Stability",
    description:
      "Backed by a multi-sector, family-run import/export business with over 15 years of diversified operations across several industries.",
    icon: "mdi:scale-balance",
  },
  {
    title: "QMS",
    description:
      "We operate fully-compliant quality management systems to ensure superior product quality and efficacy.",
    icon: "mdi:cog-sync",
  },
  {
    title: "Supply Chain Management",
    description:
      "A strong sales team enables nationwide distribution to hospitals, pharmacies, and skin clinics through a robust supply chain.",
    icon: "mdi:truck-delivery",
  },
  {
    title: "Marketing Expertise",
    description:
      "Our team’s market insights and connections help brands grow through strategic marketing and deep industry understanding.",
    icon: "mdi:account-tie",
  },
  {
    title: "Trusted Partners",
    description:
      "We collaborate with leading dermatologists in Sri Lanka who actively recommend and promote our partner products.",
    icon: "mdi:handshake-outline",
  },
];

const OurServices = () => {
  return (
    <section id="services" className="relative bg-[#f8f9fa] py-12 overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-800">
        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={false}
          config={{ tension: 60, friction: 30 }}
          initialOpacity={0.0}
          animateOpacity
          scale={1.0}
          threshold={0.1}
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">What We Do</h2>
            <p className="text-lg text-gray-600">
              We deliver comprehensive support across compliance, distribution, and marketing—ensuring partner brands
              thrive in the Sri Lankan market.
            </p>
          </div>
        </AnimatedContent>

        {/* Grid Layout for Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <AnimatedContent
              key={index}
              distance={100}
              direction="vertical"
              reverse={false}
              config={{ tension: 50, friction: 25 }}
              initialOpacity={0.0}
              animateOpacity
              scale={1.0}
              threshold={0.1}
            >
              <div className="flex flex-col items-center text-center bg-white/80 backdrop-blur-lg p-8 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition duration-300 h-full">
                <Icon icon={service.icon} width={40} className="text-orange-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
