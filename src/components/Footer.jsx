import React from "react";
import logo from "@/assets/logo-trans.png";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 pb-6 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex-1 space-y-4">
          <img src={logo} alt="Elysium Global Holdings logo" className="h-20" />

          <p className="max-w-xs text-sm text-gray-400">
            ELYSIUM GLOBAL HOLDINGS is a multi-sector family business driving innovation in pharmaceuticals, skincare,
            health supplements, and specialty goods in Sri Lanka and beyond.
          </p>
        </div>

        <div className="flex-1 space-y-4 md:flex md:justify-center">
          <div>
            <h4 className="text-base font-semibold uppercase tracking-wider text-white">Navigate</h4>

            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#story" className="transition hover:text-white">
                  Our Story
                </a>
              </li>

              <li>
                <a href="#services" className="transition hover:text-white">
                  Our Services
                </a>
              </li>

              <li>
                <a href="#health-supplements" className="transition hover:text-white">
                  Health Supplements
                </a>
              </li>

              <li>
                <a href="#divisions" className="transition hover:text-white">
                  Divisions
                </a>
              </li>

              <li>
                <a href="#cosrxSuccess" className="transition hover:text-white">
                  COSRX Story
                </a>
              </li>

              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Elysium Global Holdings (Pvt) Ltd. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
