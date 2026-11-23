import { brands } from "@/data/content";

export function BrandWall({ className = "" }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-3 lg:grid-cols-4 ${className}`}
    >
      {brands.map((b) => (
        <li key={b.name} className="relative flex min-h-32 flex-col items-center justify-center bg-white px-6 py-8 sm:min-h-40">
          <img
            src={b.logo}
            alt={b.name}
            loading="lazy"
            className="max-h-14 w-auto max-w-[78%] object-contain mix-blend-multiply sm:max-h-16"
          />
          {b.exclusive && (
            <p className="absolute inset-x-0 bottom-3 text-center text-xs font-semibold text-ember-ink">
              Exclusive in Sri Lanka
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
