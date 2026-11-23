import { brands } from "@/data/content";
import { StampTag } from "./Stamp";

// Consignment register: a numbered ledger of partner brands.
export function Register({ limit, className = "" }) {
  const rows = limit ? brands.slice(0, limit) : brands;
  return (
    <div className={`sheet ${className}`}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Partner brands distributed by Elysium in Sri Lanka</caption>
        <thead>
          <tr className="border-b-[1.5px] border-ink">
            <th scope="col" className="field-label w-16 px-4 py-3 sm:px-6">
              No.
            </th>
            <th scope="col" className="field-label px-2 py-3">
              Brand
            </th>
            <th scope="col" className="field-label hidden px-2 py-3 md:table-cell">
              Origin
            </th>
            <th scope="col" className="field-label px-4 py-3 text-right sm:px-6">
              Status in Sri Lanka
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b, i) => (
            <tr key={b.name} className="border-b border-rule last:border-b-0">
              <td className="field-value tabular px-4 py-5 text-mute sm:px-6">{String(i + 1).padStart(2, "0")}</td>
              <th scope="row" className="px-2 py-5 font-normal">
                <span className="flex items-center gap-4">
                  <img
                    src={b.logo}
                    alt=""
                    loading="lazy"
                    className="h-8 w-24 object-contain object-left mix-blend-multiply sm:h-10 sm:w-32"
                  />
                  <span className="sr-only">{b.name}</span>
                </span>
                <span className="field-label mt-1 block md:hidden">{b.origin}</span>
              </th>
              <td className="field-value hidden px-2 py-5 md:table-cell">{b.origin}</td>
              <td className="px-4 py-5 text-right sm:px-6">
                {b.exclusive ? (
                  <StampTag rotate={i % 2 ? 3 : -4}>Exclusive</StampTag>
                ) : (
                  <span className="field-value text-ink-soft">Partner brand</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
