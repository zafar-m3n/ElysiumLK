import React from "react";
import CardSwap, { Card } from "@/components/ui/CardSwap";
import AnimatedContent from "@/components/ui/AnimatedContent";

const storyParagraphs = [
  {
    title: "2016 – Foundation",
    description:
      "ELYSIUM GLOBAL HOLDINGS began as a cosmetics operation focused on Indian brands. It identified potential in Korean and Western mass-market skincare and grew into a key importer and marketer in Sri Lanka.",
  },
  {
    title: "2019 – Culture Shift",
    description:
      "As K-pop and Korean culture rose in popularity locally, ELYSIUM saw an opportunity in K-beauty. This demand laid the groundwork for major partnerships.",
  },
  {
    title: "2021 – COSRX Partnership",
    description:
      "Partnered with COSRX (Amorepacific subsidiary) for exclusive distribution in Sri Lanka. This drove massive traction through superior product quality and strategic pricing.",
  },
  {
    title: "2022 – Strategic Expansion",
    description:
      "Built strong relationships with dermatologists, cosmetologists, hospitals, and clinics. Products distributed via e-commerce, pharmacies, and skincare retailers.",
  },
  {
    title: "2023 – Global Collaborations",
    description:
      "Established partnerships with leading Korean brands: LANEIGE, Missha, Banila Co., ANUA, Isntree, Medicube, and Biodance, enabling access to a wide variety of premium K-beauty lines.",
  },
  {
    title: "2024 – Marketing Leadership",
    description:
      "Blended digital strategies (social media, influencer marketing, SEO) with traditional campaigns (print, events, sponsorships) to build a cohesive, cross-platform brand identity.",
  },
];

const OurStory = () => {
  return (
    <section
      id="story"
      className="relative bg-white pt-24 pb-32 md:pb-24 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
        <div className="z-10">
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
            <div className="mb-20 sm:mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Our Story</h2>
              <p className="text-lg text-gray-600">
                Since 2016, ELYSIUM GLOBAL HOLDINGS has grown from a regional cosmetics importer to a nationwide
                distributor and brand builder for globally acclaimed skincare brands. Here’s how it happened.
              </p>
            </div>
          </AnimatedContent>
        </div>
        <div className="relative h-80 sm:h-100 md:h-125 w-full">
          <CardSwap
            cardDistance={60}
            verticalDistance={70}
            delay={4500}
            pauseOnHover={true}
            skewAmount={4}
            width="100%"
            height="100%"
          >
            {storyParagraphs.map((item, index) => (
              <Card
                key={index}
                customClass="w-[85vw] sm:w-[75vw] md:w-[500px] h-full bg-neutral-50 rounded-2xl shadow-lg p-8 flex flex-col justify-center"
              >
                <div className="border-l-4 border-accent rounded pl-5">
                  <h3 className="text-xl font-semibold tracking-wide text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-[1.05rem] text-gray-700 leading-relaxed max-w-sm">{item.description}</p>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
