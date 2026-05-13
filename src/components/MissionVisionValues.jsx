import React from "react";
import AnimatedContent from "@/components/ui/AnimatedContent";
import Icon from "@/components/ui/Icon";

const coreValues = [
  {
    title: "Innovation",
    description: "Bringing globally renowned products to Sri Lankan consumers.",
    icon: "mdi:lightbulb-on-outline",
  },
  {
    title: "Trust",
    description: "Ensuring superior quality/efficacy products approved by national medical regulatory authorities.",
    icon: "mdi:shield-check-outline",
  },
  {
    title: "Responsibility",
    description: "Providing global brands at reasonable pricing.",
    icon: "mdi:hand-heart-outline",
  },
  {
    title: "Integrity",
    description: "Using our expertise, contacts and know-how to increase market penetration for partner brands.",
    icon: "mdi:scale-balance",
  },
];

const MissionVisionValues = () => {
  return (
    <section id="mission" className="relative bg-[#f8f9fa] py-12 overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-800">
        {/* Section Header */}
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Our Vision, Mission & Values</h2>
            <p className="text-lg text-gray-600">The purpose that drives us, and the principles that shape our work.</p>
          </div>
        </AnimatedContent>

        {/* Vision and Mission Cards */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Vision */}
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
            <div className="bg-white/70 backdrop-blur-lg p-10 rounded-2xl shadow-xl border-l-4 border-orange-500 hover:shadow-2xl transition duration-300 h-full">
              <h3 className="text-3xl font-semibold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-700 text-base leading-relaxed">
                To meet gradually increasing awareness and demand for high-quality skincare and dermatology products at
                reasonable prices.
              </p>
            </div>
          </AnimatedContent>

          {/* Mission */}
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
            <div className="bg-white/70 backdrop-blur-lg p-10 rounded-2xl shadow-xl border-l-4 border-orange-500 hover:shadow-2xl transition duration-300 h-full">
              <h3 className="text-3xl font-semibold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-700 text-base leading-relaxed">
                To become the partner of choice for cosmetics and dermatology products in Sri Lanka.
              </p>
            </div>
          </AnimatedContent>
        </div>

        {/* Core Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((val, idx) => (
            <AnimatedContent
              key={val.title}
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
                <Icon icon={val.icon} width={40} className="text-orange-500 mb-4" />
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{val.title}</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{val.description}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVisionValues;
