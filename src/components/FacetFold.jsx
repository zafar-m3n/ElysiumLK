import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FACES, HEX } from "./cube-geometry";

const ORDER = ["top", "left", "right"];
const TONES = { top: "var(--color-amber)", left: "var(--color-orange)", right: "var(--color-ember)" };
// Where each face starts before it folds into the cube (in SVG units).
const APART = { top: [0, -46], left: [-44, 26], right: [44, 26] };

/*
  The home page's signature moment. Three orange faces fold together into the
  logo's cube as the section scrolls into place; then, as the visitor reads
  each of the three parts of the business, its face lights up.
  Pre-rendered assembled with all three tones, so it reads correctly without
  JavaScript and with reduced motion.
*/
export function FacetFold({ parts }) {
  const root = useRef(null);
  const blocks = useRef([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Fold completes as the section's top travels from the bottom of the screen to 30% down.
      const p = Math.min(1, Math.max(0, (vh - box.top) / (vh * 0.7)));
      el.style.setProperty("--fold", p.toFixed(4));
      // The part whose block is nearest the middle of the screen lights its face.
      let best = null;
      let dist = Infinity;
      blocks.current.forEach((b, i) => {
        if (!b) return;
        const r = b.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (r.bottom > 0 && r.top < vh && d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(p >= 1 ? best : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="facets-title" className="container-x py-24 md:py-32" style={{ "--fold": 1 }}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 id="facets-title" className="max-w-[14ch] text-title text-ink">
              What Elysium does
            </h2>
            <svg viewBox="0 0 200 200" role="img" aria-label="The Elysium cube" className="mx-auto mt-8 w-full max-w-[24rem] lg:mx-0 lg:max-w-[28rem]">
              <polygon points={HEX} fill="none" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="3 3" />
              {ORDER.map((face, i) => {
                const [dx, dy] = APART[face];
                const lit = active === null || active === i;
                return (
                  <polygon
                    key={face}
                    points={FACES[face]}
                    fill={TONES[face]}
                    stroke="#fff"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    style={{
                      transform: `translate(calc(${dx}px * (1 - var(--fold))), calc(${dy}px * (1 - var(--fold))))`,
                      opacity: lit ? 1 : 0.18,
                      transition: "opacity 0.5s var(--ease-out)",
                    }}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {parts.map((part, i) => (
            <li
              key={part.title}
              ref={(el) => (blocks.current[i] = el)}
              className="border-t border-line py-12 first:border-t-2 first:border-ink lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center"
            >
              <h3 className="flex items-center gap-4 text-[clamp(1.9rem,1.4rem+1.6vw,2.8rem)] leading-tight text-ink">
                <span aria-hidden className="size-4 shrink-0 rotate-45 rounded-[3px]" style={{ background: TONES[ORDER[i]] }} />
                {part.title}
              </h3>
              <p className="mt-4 max-w-[50ch] text-lg text-ink-soft">{part.body}</p>
              {part.extra}
              <Link to={part.to} className="link mt-6 inline-block">
                {part.cta}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
