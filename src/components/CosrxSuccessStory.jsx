import React from "react";
import IconComponent from "@/components/ui/Icon";
import AnimatedContent from "@/components/ui/AnimatedContent";

const CosrxSuccessStory = () => {
  const strategies = [
    {
      id: 1,
      icon: "mdi:bullhorn",
      desc: "Creating and managing COSRX Sri Lanka’s Instagram, Facebook and TikTok to boost visibility and brand awareness.",
    },
    {
      id: 2,
      icon: "mdi:face-woman-profile",
      desc: "Partnering with dermatologists and clinics to reach patients with personalized COSRX product recommendations.",
    },
    {
      id: 3,
      icon: "mdi:storefront-outline",
      desc: "Affiliating with malls and pharmacy chains to secure prime shelf placement across major retail channels.",
    },
    {
      id: 4,
      icon: "mdi:shield-check-outline",
      desc: "Collaborating with NMRA to register the COSRX brand and individual SKUs for regulatory compliance and market trust.",
    },
  ];

  const socials = [
    {
      icon: "akar-icons:instagram-fill",
      label: "@cosrx_srilanka",
      href: "https://instagram.com/cosrx_srilanka",
    },
    {
      icon: "akar-icons:facebook-fill",
      label: "@cosrxsrilankaofficial",
      href: "https://facebook.com/cosrxsrilankaofficial",
    },
    {
      icon: "akar-icons:tiktok-fill",
      label: "@cosrx_srilanka",
      href: "https://tiktok.com/@cosrx_srilanka",
    },
    {
      icon: "akar-icons:link-chain",
      label: "cosrx.lk",
      href: "https://cosrx.lk",
    },
  ];

  return (
    <section id="cosrxSuccess" className="bg-white scroll-mt-28 overflow-x-clip">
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
          <h2 className="text-4xl font-bold bg-linear-to-r from-accent via-accent to-orange-400 bg-clip-text text-transparent tracking-tight uppercase">
            COSRX | A SUCCESS STORY
          </h2>
        </div>
      </AnimatedContent>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 grid md:grid-cols-2 gap-12 items-start overflow--x-clip">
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
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Who is COSRX?</h3>
              <p className="text-base text-gray-700 leading-relaxed">
                COSRX is a global top 3 wholesale and retail seller of cosmetics and perfumery hailing from Korea.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">COSRX in Sri Lanka</h3>
              <p className="text-base text-gray-700 leading-relaxed border-l-4 border-accent pl-4 italic">
                Since 2019, ELYSIUM GLOBAL HOLDINGS has brought COSRX to local markets with great success — thanks to
                its proven efficacy, affordability, and rising K-beauty trends in Sri Lanka.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-accent text-sm font-medium hover:underline"
                  >
                    <IconComponent
                      icon={social.icon}
                      width={36}
                      className="bg-accent p-2 rounded text-white hover:p-1 transition-all duration-300"
                    />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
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
          <div className="grid grid-cols-2 gap-6">
            {strategies.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center text-center gap-4 p-5 bg-accent/5 border border-accent/10 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex flex-col items-center justify-start">
                  <IconComponent icon={item.icon} width={26} className="text-accent mb-1" />
                  <div className="text-sm font-bold text-accent">{item.id}</div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default CosrxSuccessStory;
