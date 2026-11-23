import { brands } from "@/data/content";
import { CubeMark } from "./Cube";

// Logo wall: white tiles; exclusive brands carry the cube mark.
export function BrandWall({ className = "" }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 ${className}`}>
      {brands.map((b) => (
        <li
          key={b.name}
          className="group relative flex min-h-32 flex-col items-center justify-center rounded-2xl bg-white px-6 py-8 ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_18px_40px_-28px_rgba(26,28,32,0.5)] sm:min-h-40"
        >
          <img
            src={b.logo}
            alt={b.name}
            loading="lazy"
            className="max-h-12 w-auto max-w-[72%] object-contain sm:max-h-14"
          />
          <p className="meta absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
            {b.exclusive ? (
              <>
                <CubeMark className="size-3.5" />
                <span className="font-semibold text-orange-ink">Exclusive in Sri Lanka</span>
              </>
            ) : (
              <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">{b.origin}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
