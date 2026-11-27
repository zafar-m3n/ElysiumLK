import { useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { brands } from "@/data/content";

// Where cell i starts in a grid of (2 x perRow + 1) columns: each cell spans two
// columns, and every other row shifts one column right so the rows interlock.
const colStart = (i, perRow) => 1 + (i % perRow) * 2 + (Math.floor(i / perRow) % 2);

/*
  The international brands as a honeycomb: hexagon cells, 2 / 3 / 4 per row on
  phones / tablets / laptops, with alternate rows offset by half a cell and
  tucked up into the row above. Each cell can be linked to (#cosrx etc.) and
  rings ember when it is named in the address.
*/
export function BrandHoneycomb() {
  // The brand named in the address (e.g. /brands#cosrx) gets an ember rim.
  // Read through useSyncExternalStore so the pre-rendered HTML (no hash) hydrates
  // cleanly and the highlight is applied straight after; useLocation re-renders on navigation.
  useLocation();
  const hash = useSyncExternalStore(
    () => () => {},
    () => window.location.hash,
    () => "",
  );
  const target = decodeURIComponent(hash.slice(1));
  return (
    <ul className="grid grid-cols-5 gap-x-2 md:grid-cols-7 md:gap-x-3 lg:grid-cols-9 lg:gap-x-4">
      {brands.map((b, i) => (
        <li
          key={b.id}
          id={b.id}
          data-active={target === b.id || undefined}
          className="group col-span-2 col-start-[var(--c2)] mb-[-9.5%] scroll-mt-32 md:col-start-[var(--c3)] md:mb-[-6.8%] lg:col-start-[var(--c4)] lg:mb-[-5.2%]"
          style={{ "--c2": colStart(i, 2), "--c3": colStart(i, 3), "--c4": colStart(i, 4) }}
        >
          <div
            className={`hex p-[3px] transition-colors duration-300 group-hover:bg-orange ${
              target === b.id ? "!bg-ember p-[5px]" : b.exclusive ? "bg-orange" : "bg-line"
            }`}
          >
            <div className="hex flex aspect-[1/1.1547] flex-col items-center justify-center bg-white px-[16%] text-center">
              <img
                src={b.logo}
                alt=""
                loading="lazy"
                className="h-7 w-auto max-w-full object-contain transition-transform duration-300 group-hover:-translate-y-1 sm:h-10 lg:h-12"
              />
              <h3 className="sr-only sm:not-sr-only sm:mt-3 sm:text-lg sm:leading-tight sm:text-ink">{b.name}</h3>
              <p className="hidden text-sm text-mute sm:block">{b.origin}</p>
              {b.exclusive && (
                <p className="mt-2 rounded-full bg-orange-wash px-2.5 py-0.5 text-[0.7rem] font-semibold text-orange-ink sm:mt-1.5 sm:text-xs">
                  Exclusive<span className="hidden sm:inline"> in Sri Lanka</span>
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
