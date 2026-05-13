import React, { useState, useEffect } from "react";
import Icon from "@/components/ui/Icon";
import Tooltip from "@/components/ui/Tooltip";
import AnimatedContent from "@/components/ui/AnimatedContent";
import useWidth from "@/hooks/useWidth";
import logo from "@/assets/logo.png";

const Header = () => {
  const { width, breakpoints } = useWidth();
  const isMobile = width < breakpoints.md;
  const [isOpen, setIsOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("");
  const [openSubMenu, setOpenSubMenu] = useState("");

  const menuItems = [
    { label: "Mission & Values", id: "mission" },
    { label: "Our Story", id: "story" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" },
    {
      label: "More",
      children: [
        { label: "Health Supplements", id: "health-supplements" },
        { label: "Divisions", id: "divisions" },
        { label: "Partners", id: "partners" },
        { label: "COSRX Success", id: "cosrxSuccess" },
      ],
    },
  ];

  const handleScroll = () => {
    const scrollPosition = window.scrollY;

    menuItems.forEach((item) => {
      const sections = item.children ? item.children : [item];

      sections.forEach((subItem) => {
        const section = document.getElementById(subItem.id);

        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (scrollPosition >= sectionTop - 50 && scrollPosition < sectionTop + sectionHeight - 50) {
            setCurrentSection(subItem.id);
          }
        }
      });
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 shadow-sm backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-gray-300 px-4 py-2 sm:px-6 md:border-0 lg:px-8">
        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse={isMobile ? false : true}
          config={{ tension: 50, friction: 25 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="flex items-center">
            <a href="/" aria-label="Go to homepage">
              <img src={logo} alt="Elysium Global Holdings logo" className="h-20 w-auto cursor-pointer" />
            </a>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={false}
          config={{ tension: 50, friction: 25 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="hidden flex-1 items-center justify-center space-x-8 font-medium text-black lg:flex">
            {menuItems.map((item) =>
              item.children ? (
                <div key={item.label} className="group relative">
                  <span className="flex cursor-pointer items-center gap-1 hover:text-orange-500">
                    {item.label}
                    <Icon icon="heroicons:chevron-down" width={16} />
                  </span>

                  <div className="invisible absolute left-0 top-full z-50 mt-2 min-w-52 translate-y-2 rounded border border-orange-500 bg-white py-2 opacity-0 shadow-lg transition-all duration-300 ease-in-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((sub) => (
                      <a
                        key={sub.id}
                        href={`#${sub.id}`}
                        className={`block px-4 py-2 hover:bg-orange-100 ${
                          currentSection === sub.id ? "text-orange-500" : "text-black"
                        }`}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`hover:text-orange-500 ${currentSection === item.id ? "text-orange-500" : "text-black"}`}
                >
                  {item.label}
                </a>
              ),
            )}
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse={false}
          config={{ tension: 50, friction: 25 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
        >
          <div className="hidden items-center space-x-6 text-black lg:flex">
            <Tooltip
              content={
                <>
                  <strong>Ayub Khan</strong>
                  <br />
                  +94 743 115 383
                  <br />
                  elysiumglobal.ayubk@gmail.com
                </>
              }
            >
              <Icon
                icon="mdi:user"
                width={36}
                className="cursor-pointer rounded bg-orange-500 p-2 text-white transition-all duration-300 hover:p-1"
              />
            </Tooltip>

            <Tooltip
              content={
                <>
                  <strong>Raisul Haq</strong>
                  <br />
                  +94 772 482 238
                  <br />
                  elysiumglobal.raisulhaq@gmail.com
                </>
              }
            >
              <Icon
                icon="mdi:user"
                width={36}
                className="cursor-pointer rounded bg-orange-500 p-2 text-white transition-all duration-300 hover:p-1"
              />
            </Tooltip>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-orange-500" aria-label="Toggle menu">
              <Icon icon={isOpen ? "mdi:close" : "mdi:menu"} width="28" />
            </button>
          </div>
        </AnimatedContent>
      </div>

      <div
        className={`space-y-4 overflow-hidden bg-white px-4 transition-all duration-500 ease-in-out lg:hidden ${
          isOpen ? "max-h-125 pt-2 pb-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {menuItems.map((item) =>
          item.children ? (
            <div key={item.label}>
              <div
                onClick={() => setOpenSubMenu(openSubMenu === item.label ? "" : item.label)}
                className="flex cursor-pointer items-center justify-between font-semibold text-black"
              >
                <span>{item.label}</span>

                <Icon
                  icon="heroicons:chevron-down"
                  width="20"
                  className={`transition-transform duration-300 ${openSubMenu === item.label ? "rotate-180" : ""}`}
                />
              </div>

              <div
                className={`ml-4 overflow-hidden transition-all duration-300 ease-in-out ${
                  openSubMenu === item.label ? "visible mt-1 max-h-96 opacity-100" : "invisible max-h-0 opacity-0"
                }`}
              >
                {item.children.map((sub) => (
                  <a
                    key={sub.id}
                    href={`#${sub.id}`}
                    onClick={() => {
                      setIsOpen(false);
                      setOpenSubMenu("");
                    }}
                    className={`block py-1 hover:text-orange-500 ${
                      currentSection === sub.id ? "text-orange-500" : "text-black"
                    }`}
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsOpen(false)}
              className={`block hover:text-orange-500 ${currentSection === item.id ? "text-orange-500" : "text-black"}`}
            >
              {item.label}
            </a>
          ),
        )}

        <div className="mt-4 flex flex-col space-y-4">
          <div className="flex items-center space-x-3">
            <Icon icon="mdi:user" width={36} className="shrink-0 rounded bg-orange-500 p-2 text-white" />

            <div className="text-sm text-black">
              <p className="font-semibold">Ayub Khan</p>
              <p>+94 743 115 383</p>
              <a href="mailto:elysiumglobal.ayubk@gmail.com" className="hover:text-orange-500">
                elysiumglobal.ayubk@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Icon icon="mdi:user" width={36} className="shrink-0 rounded bg-orange-500 p-2 text-white" />

            <div className="text-sm text-black">
              <p className="font-semibold">Raisul Haq</p>
              <p>+94 772 482 238</p>
              <a href="mailto:elysiumglobal.raisulhaq@gmail.com" className="hover:text-orange-500">
                elysiumglobal.raisulhaq@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
