// A photo cropped to the logo's hexagon, with an offset orange outline behind it.
export function HexFrame({ children, className = "", outline = "right", reveal = true }) {
  const offset = outline === "left" ? "-translate-x-[6%] translate-y-[3%]" : "translate-x-[6%] translate-y-[3%]";
  return (
    <div className={`relative ${reveal ? "reveal" : ""} ${className}`}>
      <svg
        viewBox="0 0 100 115.47"
        aria-hidden
        className={`absolute inset-0 h-full w-full ${offset}`}
        preserveAspectRatio="none"
      >
        <polygon
          points="50,0.8 99.2,29.2 99.2,86.3 50,114.7 0.8,86.3 0.8,29.2"
          fill="none"
          stroke="var(--color-orange)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="hex relative aspect-[1/1.1547] overflow-hidden bg-mist">{children}</div>
    </div>
  );
}
