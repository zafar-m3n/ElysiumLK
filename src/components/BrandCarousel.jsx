import { brands } from "@/data/content";

// One hexagon logo tile. Exclusive brands get an orange hexagon rim.
function Tile({ brand, repeat }) {
  return (
    <li className="shrink-0">
      <div className={`hex grid w-36 place-items-center p-[3px] sm:w-44 ${brand.exclusive ? "bg-orange" : "bg-line"}`}>
        <div className="hex flex aspect-[1/1.1547] w-full flex-col items-center justify-center gap-2 bg-white">
          <img src={brand.logo} alt={repeat ? "" : brand.name} loading="eager" decoding="async" className="max-h-9 w-auto max-w-[62%] object-contain sm:max-h-11" />
          {brand.exclusive && <p className="text-xs font-semibold text-orange-ink sm:text-sm">Exclusive</p>}
        </div>
      </div>
    </li>
  );
}

// A row that drifts sideways forever; the list is doubled so the loop is seamless.
function Row({ items, reverse = false, offset = false }) {
  return (
    <div className={`group flex overflow-hidden ${offset ? "pl-[5rem] sm:pl-[6rem]" : ""}`}>
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={`flex shrink-0 items-start gap-4 pr-4 motion-safe:animate-[drift_48s_linear_infinite] group-hover:[animation-play-state:paused] ${
            reverse ? "motion-safe:[animation-direction:reverse]" : ""
          }`}
        >
          {items.map((b, i) => (
            <Tile key={i} brand={b} repeat={copy === 1 || i >= items.length / 2} />
          ))}
        </ul>
      ))}
    </div>
  );
}

/*
  The brands as a honeycomb that drifts across the page: two rows of hexagon
  tiles moving in opposite directions, interlocked like the cells of the logo.
  Pauses on hover; with reduced motion the rows simply sit still.
*/
export function BrandCarousel() {
  const half = Math.ceil(brands.length / 2);
  const rowA = [...brands.slice(0, half), ...brands.slice(0, half)];
  const rowB = [...brands.slice(half), ...brands.slice(half)];
  return (
    <div className="relative [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <Row items={rowA} />
      <div className="-mt-7 sm:-mt-9">
        <Row items={rowB} reverse offset />
      </div>
    </div>
  );
}
