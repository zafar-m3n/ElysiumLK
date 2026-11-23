// Hexagon cells set in a honeycomb: every second cell drops into the gap below
// its neighbours on large screens, so the row interlocks like the logo. Stacks on phones.
export function Honeycomb({ items, tone = "light", className = "" }) {
  const styles = {
    light: ["bg-white ring-line", "text-ink", "text-ink-soft"],
    mist: ["bg-mist ring-line", "text-ink", "text-ink-soft"],
    ember: ["bg-white/10 ring-white/25", "text-white", "text-white/90"],
  }[tone];
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 lg:flex lg:justify-center lg:gap-0 lg:pb-[14.9rem] ${className}`}>
      {items.map((it, i) => (
        <li
          key={it.title}
          className={`lg:w-[17rem] lg:shrink-0 lg:p-1 ${i ? "lg:-ml-[8.5rem]" : ""} ${i % 2 ? "lg:translate-y-[14.9rem]" : ""}`}
        >
          <div className={`flex h-full flex-col justify-center rounded-2xl p-7 ring-1 lg:hex lg:aspect-[1/1.1547] lg:rounded-none lg:px-10 lg:text-center lg:ring-0 ${styles[0]}`}>
            {it.icon && <div className="mb-4 lg:mx-auto">{it.icon}</div>}
            <h3 className={`text-2xl ${styles[1]}`}>{it.title}</h3>
            <p className={`mt-2 text-[0.97rem] leading-snug ${styles[2]}`}>{it.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
