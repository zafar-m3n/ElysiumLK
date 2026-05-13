import React from "react";
import TextGenerateEffect from "@/components/ui/TextGenerate";
import heroBg from "@/assets/herobg.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[calc(100vh-5rem)] w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      />

      <div className="absolute inset-0 bg-black/50 -z-10" />

      <div className="container mx-auto px-4 text-center text-white max-w-4xl">
        <TextGenerateEffect
          words="Elysium Global Holdings"
          duration={0.6}
          animated
          className="text-4xl md:text-5xl lg:text-6xl drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] uppercase"
        />

        <TextGenerateEffect
          words="Built to lead. Committed to legacy. Inspired by innovation."
          duration={0.5}
          animated
          className="text-base md:text-lg mt-3 text-gray-300 font-medium tracking-wide"
        />

        <TextGenerateEffect
          words="A multi-sector, family-run enterprise shaping excellence in sanitaryware, pharmaceuticals, fragrances, skincare, tea, and gems — built on innovation, responsibility, and trust."
          duration={0.4}
          animated
          className="text-lg drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] font-normal mt-6"
        />

        <div className="mt-10">
          <a
            href="#our-story"
            className="inline-block px-6 py-3 rounded-lg backdrop-blur-md bg-white/10 border border-white/20 text-white transition-all duration-300 
                       hover:shadow-[0_0_25px_rgba(255,123,0,0.6)] hover:bg-white/15 hover:border-orange-400"
          >
            Explore Our Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
