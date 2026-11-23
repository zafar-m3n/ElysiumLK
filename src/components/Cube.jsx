// Faces: top (amber), left (orange) and right (ember), like the logo's gradient.

import { FACES } from "./cube-geometry";

const TONES = { top: "var(--color-amber)", left: "var(--color-orange)", right: "var(--color-ember)" };

/**
 * Small cube mark. `active` highlights one face ("top" | "left" | "right");
 * without it, `tone="full"` shows all three oranges and `tone="line"` an outline.
 */
export function CubeMark({ active, tone = "full", className = "size-4" }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={className}>
      {Object.entries(FACES).map(([face, points]) => {
        const on = active ? face === active : tone === "full";
        return (
          <polygon
            key={face}
            points={points}
            fill={on ? TONES[face] : "transparent"}
            stroke={on ? TONES[face] : "currentColor"}
            strokeWidth={on ? 1 : 10}
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}
