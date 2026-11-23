import { useId, useState } from "react";

const C = 0.866;
const S = 0.5;
const U = 34; // one cube edge, in SVG units
const pt = (x, y, z) => `${((x - y) * C * U).toFixed(1)},${((x + y) * S * U - z * U).toFixed(1)}`;

// Column i of the staircase: a 1 x 1 block, i + 1 cubes tall, each one set a
// step further back (up and to the right), so every top face stays visible.
function column(i) {
  const h = i + 1;
  const y0 = -i;
  const y1 = -i + 1;
  return {
    top: [pt(0, y0, h), pt(1, y0, h), pt(1, y1, h), pt(0, y1, h)].join(" "),
    left: [pt(0, y1, 0), pt(1, y1, 0), pt(1, y1, h), pt(0, y1, h)].join(" "),
    right: [pt(1, y0, 0), pt(1, y1, 0), pt(1, y1, h), pt(1, y0, h)].join(" "),
    label: pt(0.5, -i + 0.5, h).split(",").map(Number),
    rings: Array.from({ length: h - 1 }, (_, k) => [pt(0, y1, k + 1), pt(1, y1, k + 1), pt(1, y0, k + 1)].join(" ")),
  };
}

/*
  The services as an isometric staircase built from the logo's cubes: each step
  is one column, one cube taller than the last. Choosing a step lights its
  column and opens its description.
*/
export function Staircase({ steps }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const cols = steps.map((_, i) => column(i));
  const n = steps.length;
  const minX = -C * U - 4;
  const maxX = n * C * U + 4;
  const minY = -(n - 1) * S * U - n * U - 4;
  const maxY = U + 4;
  // Draw from the back (tallest) to the front.
  const order = cols.map((c, i) => i).reverse();

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <svg
        viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
        aria-hidden
        className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
      >
        {order.map((i) => {
          const c = cols[i];
          const on = i === active;
          return (
            <g key={i} className="cursor-pointer" onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
              <polygon points={c.left} fill={on ? "var(--color-orange)" : "#f6c9b1"} stroke="#fff" strokeWidth="1.2" />
              <polygon points={c.right} fill={on ? "var(--color-ember)" : "#eaa98e"} stroke="#fff" strokeWidth="1.2" />
              <polygon points={c.top} fill={on ? "var(--color-amber)" : "#fde3c8"} stroke="#fff" strokeWidth="1.2" />
              {c.rings.map((r) => (
                <polyline key={r} points={r} fill="none" stroke="#fff" strokeWidth="1" opacity="0.7" />
              ))}
              <text
                x={c.label[0]}
                y={c.label[1] + 5}
                textAnchor="middle"
                fontSize="15"
                fontWeight="600"
                fill={on ? "var(--color-ink)" : "var(--color-orange-ink)"}
              >
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>

      <ol className="lg:col-span-5 lg:col-start-8">
        {steps.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.title} className={`border-b border-line ${i === 0 ? "border-t" : ""}`}>
              <h3>
                <button
                  type="button"
                  id={`${id}-h${i}`}
                  aria-expanded={on}
                  aria-controls={`${id}-p${i}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="flex w-full items-center gap-4 py-5 text-left"
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-lg text-lg font-semibold transition-colors ${
                      on ? "bg-ember text-white" : "bg-mist text-orange-ink"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-2xl transition-colors ${on ? "text-ink" : "text-ink-soft"}`}>{step.title}</span>
                </button>
              </h3>
              <div
                id={`${id}-p${i}`}
                role="region"
                aria-labelledby={`${id}-h${i}`}
                className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden pl-14 text-ink-soft">
                  <span className="block pb-6">{step.body}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
