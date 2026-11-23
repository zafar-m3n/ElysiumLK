import { useEffect, useRef } from "react";
import Picture from "./Picture";

/*
  The home page's cinematic opening. The photo starts as a framed picture in
  the middle of the screen and opens to the full width as the visitor scrolls,
  then a caption settles in over it. It is pre-rendered fully open, so it reads
  correctly without JavaScript and with reduced motion; the client only closes
  the frame when motion is allowed.
*/
export function Aperture({ name, alt, children }) {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -box.top / (travel * 0.8))) : 1;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Eased progress, computed in CSS from --p.
  const e = "(1 - (1 - var(--p)) * (1 - var(--p)))";
  return (
    <section ref={root} className="relative h-[190svh]" style={{ "--p": 1 }} aria-label="Introduction">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center">
        <div
          className="relative h-full w-full overflow-hidden bg-pearl"
          style={{
            clipPath: `inset(calc((1 - ${e}) * 14%) calc((1 - ${e}) * 22%) calc((1 - ${e}) * 14%) calc((1 - ${e}) * 22%))`,
          }}
        >
          <Picture
            name={name}
            alt={alt}
            priority
            className="h-full w-full object-cover object-[16%_60%] md:object-[left_center]"
            style={{ transform: `translateX(calc((1 - ${e}) * 19%)) scale(calc(1.18 - 0.18 * ${e}))` }}
          />
          {children && (
            <div
              className="absolute inset-x-0 bottom-0 transition-none"
              style={{ opacity: `clamp(0, calc((var(--p) - 0.72) * 4), 1)`, transform: `translateY(calc((1 - var(--p)) * 2rem))` }}
            >
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
