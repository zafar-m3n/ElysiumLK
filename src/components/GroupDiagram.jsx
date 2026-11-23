// The family group as a cluster of hexagons: the group in the centre and its
// four companies around it, joined by lines. Each company links to its details.
const SPOTS = [
  { x: 22, y: 18 },
  { x: 78, y: 18 },
  { x: 22, y: 82 },
  { x: 78, y: 82 },
];

export function GroupDiagram({ companies }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full">
        {SPOTS.map((s) => (
          <line key={`${s.x}${s.y}`} x1="50" y1="50" x2={s.x} y2={s.y} stroke="var(--color-line-strong)" strokeWidth="0.4" strokeDasharray="1.2 1.2" />
        ))}
      </svg>

      <div className="hex absolute left-1/2 top-1/2 grid aspect-[1/1.1547] w-[38%] -translate-x-1/2 -translate-y-1/2 place-items-center bg-ember p-4 text-center text-white">
        <p className="text-[clamp(0.85rem,0.6rem+1vw,1.25rem)] font-semibold leading-tight">
          Family group
          <span className="block font-normal text-white/90">Colombo</span>
        </p>
      </div>

      <ul>
        {companies.map((c, i) => (
          <li key={c.entity} className="absolute w-[34%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}>
            <a
              href={`#company-${i + 1}`}
              className="group hex grid aspect-[1/1.1547] w-full place-items-center bg-line p-[2px] transition-colors hover:bg-orange focus-visible:bg-orange"
            >
              <span className="hex grid h-full w-full place-items-center bg-white px-[14%] text-center">
                <span>
                  <span className="block text-[clamp(0.7rem,0.45rem+0.9vw,1.05rem)] font-semibold leading-tight text-ink">
                    {c.short}
                  </span>
                  <span className="mt-1 block text-[clamp(0.62rem,0.45rem+0.5vw,0.82rem)] leading-tight text-mute">{c.sectorShort}</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
