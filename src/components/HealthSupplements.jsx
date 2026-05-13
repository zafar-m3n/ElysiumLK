import React from "react";
import AnimatedContent from "@/components/ui/AnimatedContent";
import Icon from "@/components/ui/Icon";

import lifestyleImage from "@/assets/dnex-vitamin-d3-k2-lifestyle.webp";
import bottleImage from "@/assets/dnex-vitamin-d3-k2-bottle.webp";
import boxBottleImage from "@/assets/dnex-vitamin-d3-k2-box-bottle.webp";

function HealthSupplements() {
  const highlights = [
    {
      icon: "mdi:bone",
      title: "Bone Health Support",
      description: "Formulated with Vitamin D-3 and K-2 to support daily bone health and wellness routines.",
    },
    {
      icon: "mdi:heart-pulse",
      title: "Cardiovascular Support",
      description: "Designed to support cardiovascular wellness as part of a balanced supplement routine.",
    },
    {
      icon: "mdi:capsule",
      title: "120 Capsules",
      description: "A convenient capsule format for consistent daily use.",
    },
  ];

  return (
    <section id="health-supplements" className="-mt-20 relative scroll-mt-28 overflow-hidden bg-white py-20">
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-orange-50 to-white" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={false}
          config={{ tension: 60, friction: 30 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Health Supplements</p>

            <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">D-NEX Vitamin D-3 & K-2</h2>

            <p className="mt-5 text-base leading-relaxed text-gray-700 md:text-lg">
              A premium daily supplement with Vitamin D-3 and K-2, created to support bone health, cardiovascular
              wellness, and everyday nutritional balance.
            </p>
          </div>
        </AnimatedContent>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <AnimatedContent
            distance={100}
            direction="horizontal"
            reverse
            config={{ tension: 60, friction: 30 }}
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
          >
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-orange-100 bg-orange-50 shadow-xl">
                <img
                  src={lifestyleImage}
                  alt="D-NEX Vitamin D-3 and K-2 supplement bottle and box on a table"
                  className="h-105 w-full object-cover md:h-140"
                />
              </div>

              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-lg backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">D-NEX</p>
                <p className="mt-1 text-lg font-bold text-gray-900">1,000 IU / 45 mcg</p>
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="horizontal"
            reverse={false}
            config={{ tension: 60, friction: 30 }}
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
          >
            <div className="space-y-8">
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                  Featured Product
                </p>

                <h3 className="text-3xl font-bold text-gray-900">Vitamin D-3 & K-2 Supplement</h3>

                <p className="mt-4 text-base leading-relaxed text-gray-700">
                  D-NEX Vitamin D-3 & K-2 is part of our health supplements category, supporting wellness-focused
                  consumers looking for quality daily nutritional support in Sri Lanka.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 p-4">
                    <img
                      src={bottleImage}
                      alt="D-NEX Vitamin D-3 and K-2 supplement bottle"
                      className="h-56 w-full object-contain"
                    />
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 p-4">
                    <img
                      src={boxBottleImage}
                      alt="D-NEX Vitamin D-3 and K-2 supplement box and bottle"
                      className="h-56 w-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5 text-center shadow-sm"
                  >
                    <Icon icon={item.icon} width={34} className="mx-auto mb-3 text-orange-500" />
                    <h4 className="mb-2 text-sm font-bold text-gray-900">{item.title}</h4>
                    <p className="text-xs leading-relaxed text-gray-700">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire Now
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-lg border border-orange-200 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:border-orange-500 hover:text-orange-500"
                >
                  View Our Services
                </a>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

export default HealthSupplements;
