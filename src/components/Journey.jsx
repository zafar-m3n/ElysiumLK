import { useEffect, useRef, useState } from "react";
import { Stamp } from "./Stamp";
import { Fields } from "./Blocks";
import Picture from "./Picture";
import { checkpoints } from "@/data/content";

/*
  The signature moment: a route line from Seoul to the shelf. It draws as the
  visitor scrolls, and each checkpoint's stamp inks when the line reaches it.
  Pre-rendered fully drawn and inked; the client rewinds it only when motion is
  allowed, so it never hides content without JavaScript or for reduced motion.
*/
export function Journey() {
  const root = useRef(null);
  const rail = useRef(null);
  const nodes = useRef([]);
  const [reached, setReached] = useState(checkpoints.length);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = rail.current.getBoundingClientRect();
      // The line's tip sits 60% down the viewport.
      const tip = window.innerHeight * 0.6 - box.top;
      const p = Math.min(1, Math.max(0, tip / box.height));
      root.current.style.setProperty("--route", p.toFixed(4));
      const n = nodes.current.filter((el) => el && el.getBoundingClientRect().top - box.top <= tip).length;
      setReached(n);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(() => {
      setAnimate(true);
      update();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="journey-title"
      className="container-x relative pb-10 pt-20 md:pt-28"
      style={{ "--route": 1 }}
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 id="journey-title" className="font-display text-title text-ink lg:col-span-7">
          Four checkpoints between a brand and a Sri Lankan customer
        </h2>
        <p className="max-w-[46ch] text-ink-soft lg:col-span-4 lg:col-start-9 lg:self-end">
          We take on every one of them, so a brand only has to work with one partner to sell properly in Sri Lanka.
        </p>
      </div>

      <div className="relative mt-16 pl-12 sm:pl-20 lg:pl-0">
        {/* The route: a hairline track and the ink line that fills it. */}
        <div
          ref={rail}
          aria-hidden
          className="absolute bottom-16 left-4 top-4 w-[3px] sm:left-8 lg:left-[calc((100%/12)*1.5)]"
        >
          <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,var(--color-rule-strong)_0_6px,transparent_6px_12px)] [mask:linear-gradient(#000,#000)] opacity-80" />
          <div
            className="absolute inset-x-0 top-0 origin-top bg-stamp"
            style={{ height: "100%", transform: "scaleY(var(--route))" }}
          />
        </div>

        {/* Origin */}
        <div className="relative grid lg:grid-cols-12">
          <span aria-hidden className="absolute -left-[2.56rem] top-2 size-5 rounded-full border-[3px] border-stamp bg-paper sm:-left-[3.56rem] lg:left-[calc((100%/12)*1.5-0.5rem)]" />
          <div className="lg:col-span-6 lg:col-start-3">
            <p className="field-label">Origin</p>
            <p className="font-display mt-1 text-4xl text-ink sm:text-5xl">Seoul, South Korea, and beyond</p>
          </div>
        </div>

        <ol className="mt-6">
          {checkpoints.map((c, i) => {
            const inked = !animate || i < reached;
            return (
              <li key={c.title} className="relative grid gap-8 border-b border-rule py-14 last:border-b-0 lg:grid-cols-12 lg:py-20">
                <span
                  ref={(el) => (nodes.current[i] = el)}
                  aria-hidden
                  className={`absolute -left-[2.35rem] top-[4.25rem] size-3.5 rotate-45 transition-colors duration-300 sm:-left-[3.35rem] lg:left-[calc((100%/12)*1.5-0.33rem)] lg:top-[5.4rem] ${
                    inked ? "bg-stamp" : "bg-rule-strong"
                  }`}
                />
                <div className="lg:col-span-6 lg:col-start-3">
                  <p className="field-label tabular">
                    Checkpoint {i + 1} of {checkpoints.length}
                  </p>
                  <h3 className="font-display mt-2 text-[clamp(2.2rem,1.6rem+2vw,3.4rem)] leading-none text-ink">{c.title}</h3>
                  <p className="mt-5 max-w-[52ch] text-ink-soft">{c.body}</p>
                  <Fields items={c.fields} className="mt-6 max-w-xl" />
                </div>
                <div className="flex items-start lg:col-span-3 lg:col-start-10 lg:justify-end">
                  <Stamp
                    top="Elysium checkpoint"
                    bottom={`${i + 1} of ${checkpoints.length} · Sri Lanka`}
                    center={c.stamp.center}
                    sub={c.stamp.sub}
                    rotate={[-9, 7, -4, 11][i]}
                    size={208}
                    state={inked ? "inked" : "pending"}
                    className="w-36 sm:w-48 lg:w-52"
                  />
                </div>
                {i === checkpoints.length - 1 && (
                  <div className="overflow-hidden lg:col-span-10 lg:col-start-3">
                    <Picture
                      name="operations"
                      alt="Shelves stocked with pharmacy and skincare products"
                      sizes="(min-width: 1024px) 80vw, 100vw"
                      className="aspect-[16/9] w-full object-cover object-[50%_40%] lg:aspect-[21/9]"
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Destination */}
        <div className="relative grid pt-4 lg:grid-cols-12">
          <span
            aria-hidden
            className={`absolute -left-[2.56rem] top-6 size-5 rounded-full transition-colors duration-300 sm:-left-[3.56rem] lg:left-[calc((100%/12)*1.5-0.5rem)] ${
              !animate || reached === checkpoints.length ? "bg-stamp" : "bg-rule-strong"
            }`}
          />
          <div className="lg:col-span-8 lg:col-start-3">
            <p className="field-label">Destination</p>
            <p className="font-display mt-1 text-4xl text-ink sm:text-5xl">A pharmacy shelf in Sri Lanka</p>
          </div>
        </div>
      </div>
    </section>
  );
}
