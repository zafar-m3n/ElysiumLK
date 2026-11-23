// A vertical timeline: hexagon year markers on a centre line, entries alternating
// left and right on large screens and stacked on a side line on phones.
export function Timeline({ entries }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-0 left-7 top-0 w-px bg-line lg:left-1/2" />
      {entries.map((e, i) => {
        const right = i % 2 === 1;
        return (
          <li key={e.year} className="relative grid pb-12 pl-20 last:pb-0 lg:grid-cols-2 lg:pl-0">
            <span
              aria-hidden
              className="hex absolute left-0 top-0 grid h-16 w-14 place-items-center bg-orange text-sm font-semibold text-ink lg:left-1/2 lg:-translate-x-1/2"
            >
              {e.year}
            </span>
            <div className={`${right ? "lg:col-start-2 lg:pl-20" : "lg:pr-20 lg:text-right"}`}>
              <p className="sr-only">{e.year}</p>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-line sm:p-7">
                <h3 className="text-2xl text-ink">{e.title}</h3>
                <p className="mt-2 text-ink-soft">{e.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
