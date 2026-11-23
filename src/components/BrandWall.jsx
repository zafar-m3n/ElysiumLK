import { brands } from "@/data/content";

// Logo wall: white tiles on hairlines; the brand's origin rises in on hover.
export function BrandWall({ className = "" }) {
  return (
    <ul className={`grid grid-cols-2 gap-px bg-hair sm:grid-cols-3 lg:grid-cols-4 ${className}`}>
      {brands.map((b) => (
        <li key={b.name} className="group relative flex min-h-36 flex-col items-center justify-center overflow-hidden bg-white px-6 py-10 sm:min-h-48">
          <img
            src={b.logo}
            alt={b.name}
            loading="lazy"
            className="max-h-12 w-auto max-w-[72%] object-contain mix-blend-multiply transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-2 sm:max-h-14"
          />
          <p className="meta absolute inset-x-0 bottom-4 text-center">
            {b.exclusive ? (
              <span className="font-semibold !text-orange-ink">Exclusive in Sri Lanka</span>
            ) : (
              <span className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">{b.origin}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
