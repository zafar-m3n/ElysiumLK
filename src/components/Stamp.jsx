import { useId } from "react";

// Ink texture used by every stamp (rendered once in the layout).
export function StampDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <filter id="stamp-texture" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="blot" />
          <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.85" result="mask" />
          <feComposite in="rough" in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

// A small rectangular rubber stamp for inline statuses, e.g. "Exclusive".
export function StampTag({ children, rotate = -4, className = "" }) {
  return (
    <span
      className={`inline-block border-[2.5px] border-double border-current px-2 py-0.5 font-cond text-[0.95rem] font-semibold uppercase leading-none tracking-[0.12em] text-stamp-ink ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, filter: "url(#stamp-texture)" }}
    >
      {children}
    </span>
  );
}

/**
 * A round rubber stamp. `state` is "inked" (default) or "pending" (outline only).
 * top/bottom: text set around the ring; center: the big word; sub: a small line under it.
 */
export function Stamp({ top, bottom, center, sub, rotate = -8, state = "inked", size = 168, className = "", label }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const centerSize = center.length > 5 ? 30 : center.length > 3 ? 38 : 46;
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={label || [top, center, sub, bottom].filter(Boolean).join(", ")}
      data-state={state}
      className={`stamp shrink-0 ${className}`}
    >
      <defs>
        <path id={`t${id}`} d="M 32 100 A 68 68 0 0 1 168 100" />
        <path id={`b${id}`} d="M 24 100 A 76 76 0 0 0 176 100" />
      </defs>

      {/* Waiting outline */}
      <g className="stamp-outline" fill="none" stroke="var(--color-rule-strong)" strokeWidth="2" strokeDasharray="5 7">
        <circle cx="100" cy="100" r="92" />
        <circle cx="100" cy="100" r="78" />
      </g>

      {/* The inked stamp */}
      <g className="stamp-ink" style={{ transform: `rotate(${rotate}deg)` }} filter="url(#stamp-texture)">
        <g fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="92" strokeWidth="5" />
          <circle cx="100" cy="100" r="80" strokeWidth="1.6" />
          <line x1="40" y1="76" x2="160" y2="76" strokeWidth="1.6" />
          <line x1="40" y1="128" x2="160" y2="128" strokeWidth="1.6" />
        </g>
        <g fill="currentColor" fontFamily="var(--font-cond)" fontWeight="600">
          {top && (
            <text fontSize="15" letterSpacing="2.4">
              <textPath href={`#t${id}`} startOffset="50%" textAnchor="middle">
                {top.toUpperCase()}
              </textPath>
            </text>
          )}
          {bottom && (
            <text fontSize="14" letterSpacing="2.4" dominantBaseline="hanging">
              <textPath href={`#b${id}`} startOffset="50%" textAnchor="middle">
                {bottom.toUpperCase()}
              </textPath>
            </text>
          )}
          <text x="100" y={sub ? 109 : 114} textAnchor="middle" fontSize={centerSize} letterSpacing="1">
            {center.toUpperCase()}
          </text>
          {sub && (
            <text x="100" y="124" textAnchor="middle" fontSize="12" letterSpacing="1.6">
              {sub.toUpperCase()}
            </text>
          )}
          <circle cx="30" cy="100" r="3" />
          <circle cx="170" cy="100" r="3" />
        </g>
      </g>
    </svg>
  );
}
