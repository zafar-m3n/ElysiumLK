import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import { directors, navLeft, navRight, telHref } from "@/data/site";
import { brands } from "@/data/content";
import dnexBottle from "@/assets/dnex-vitamin-d3-k2-bottle.webp";

// Closes a popover on outside pointer-down or Escape.
function useDismiss(open, setOpen, ref) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen, ref]);
}

// Director quick contact in the utility line: name, phone and email on hover, focus or tap.
function DirectorContact({ person }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = useId();
  useDismiss(open, setOpen, ref);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !ref.current.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        className="flex items-center gap-2 py-1 text-[0.82rem] text-ink-soft transition-colors hover:text-ink aria-expanded:text-ink"
      >
        <span aria-hidden className="size-1.5 rounded-full bg-orange" />
        <span>{person.name}</span>
        <span className="tabular hidden xl:inline">{person.phone}</span>
      </button>
      <div
        id={id}
        role="group"
        aria-label={`${person.name} contact details`}
        className={`absolute right-0 top-full z-[60] pt-2 transition-[opacity,translate] duration-300 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="w-80 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(20,22,26,0.45)] ring-1 ring-hair">
          <p className="font-display text-3xl text-ink">{person.name}</p>
          <p className="meta mt-1">{person.role}, Elysium Global Holding</p>
          <ul className="mt-5 space-y-2 text-[0.95rem]">
            <li>
              <a href={telHref(person.phone)} className="flex items-center gap-3 text-ink-soft hover:text-orange-ink">
                <Phone aria-hidden size={16} strokeWidth={1.5} className="text-orange-ink" />
                <span className="tabular">{person.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${person.email}`}
                className="flex items-center gap-3 text-ink-soft [overflow-wrap:anywhere] hover:text-orange-ink"
              >
                <Mail aria-hidden size={16} strokeWidth={1.5} className="shrink-0 text-orange-ink" />
                {person.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const linkClass = ({ isActive }) =>
  `group relative whitespace-nowrap py-2 text-[0.95rem] transition-colors ${
    isActive ? "text-ink" : "text-ink-soft hover:text-ink"
  }`;

function NavItem({ item }) {
  return (
    <NavLink to={item.to} className={linkClass}>
      {({ isActive }) => (
        <>
          {item.label}
          <span
            aria-hidden
            className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-orange transition-transform duration-500 ease-[var(--ease-cine)] ${
              isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </>
      )}
    </NavLink>
  );
}

// The brands panel that opens beneath the bar from "Brands".
function BrandsPanel({ open, id, onClose }) {
  return (
    <div
      id={id}
      className={`absolute inset-x-0 top-full hidden border-y border-hair bg-white lg:block transition-[opacity,clip-path] duration-500 ease-[var(--ease-cine)] ${
        open ? "visible opacity-100 [clip-path:inset(0_0_0_0)]" : "invisible opacity-0 [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div className="container-x grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="font-display text-4xl text-ink">Our brands</p>
          <p className="mt-3 text-ink-soft">Twelve international skincare brands, two of them exclusive to Elysium in Sri Lanka.</p>
          <Link to="/brands" onClick={onClose} className="link mt-5 inline-block font-semibold">
            All brands
          </Link>
        </div>
        <ul className="grid grid-cols-3 gap-x-8 gap-y-1 lg:col-span-6">
          {brands.map((b) => (
            <li key={b.name} className="flex items-baseline gap-2 border-b border-hair py-2.5">
              <span className="font-display-text text-lg text-ink">{b.name}</span>
              {b.exclusive && <span className="meta !text-orange-ink">Exclusive</span>}
            </li>
          ))}
        </ul>
        <Link
          to="/products/d-nex-vitamin-d3-k2"
          onClick={onClose}
          className="group grid grid-cols-[5.5rem_1fr] items-center gap-5 bg-pearl p-5 lg:col-span-3"
        >
          <img src={dnexBottle} alt="" width="1122" height="1402" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <span>
            <span className="meta block">Our own brand</span>
            <span className="font-display mt-1 block text-2xl leading-tight text-ink group-hover:text-orange-ink">
              D-NEX Vitamin D3 &amp; K2
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [panelOn, setPanelOn] = useState(null);
  const [menuOn, setMenuOn] = useState(null);
  const panelOpen = panelOn === pathname;
  const menuOpen = menuOn === pathname;
  const panelId = useId();
  const closePanel = () => setPanelOn(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e) => e.key === "Escape" && setPanelOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-[background-color] duration-500 ${
          scrolled || panelOpen ? "bg-white/95 backdrop-blur-md" : "bg-white"
        }`}
        onMouseLeave={closePanel}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        {/* Utility line: collapses on scroll. */}
        <div
          className={`hidden border-b border-hair transition-[max-height,opacity] duration-500 ease-[var(--ease-cine)] lg:block ${
            scrolled ? "max-h-0 overflow-hidden opacity-0" : "max-h-12 opacity-100"
          }`}
        >
          <div className="container-x flex h-10 items-center justify-between">
            <p className="meta">Colombo, Sri Lanka. Since 2016.</p>
            <div className="flex items-center gap-7">
              {directors.map((d) => (
                <DirectorContact key={d.id} person={d} />
              ))}
            </div>
          </div>
        </div>

        <div
          className={`container-x grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ease-[var(--ease-cine)] ${
            scrolled ? "h-16" : "h-20 lg:h-24"
          }`}
        >
          {/* Left: links (desktop) or menu button (phones) */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLeft.map((item) =>
                item.panel ? (
                  <li key={item.to} className="flex items-center" onMouseEnter={() => setPanelOn(pathname)}>
                    <NavItem item={item} />
                    <button
                      type="button"
                      aria-expanded={panelOpen}
                      aria-controls={panelId}
                      aria-label="Show all brands"
                      onClick={() => setPanelOn(panelOpen ? null : pathname)}
                      className="ml-1 grid size-6 place-items-center text-ink-soft hover:text-ink"
                    >
                      <span
                        aria-hidden
                        className={`block size-1.5 border-b border-r border-current transition-transform duration-300 ${
                          panelOpen ? "translate-y-0.5 rotate-[225deg]" : "-translate-y-0.5 rotate-45"
                        }`}
                      />
                    </button>
                  </li>
                ) : (
                  <li key={item.to} onMouseEnter={closePanel}>
                    <NavItem item={item} />
                  </li>
                ),
              )}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOn(pathname)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="flex items-center gap-3 justify-self-start py-2 text-[0.95rem] text-ink lg:hidden"
          >
            <span aria-hidden className="grid gap-1.5">
              <span className="block h-px w-6 bg-ink" />
              <span className="block h-px w-4 bg-orange" />
            </span>
            Menu
          </button>

          {/* Centre: logo */}
          <Link to="/" onMouseEnter={closePanel} className="justify-self-center" aria-label="Elysium Global Holding, home">
            <img
              src="/img/logo-240.webp"
              srcSet="/img/logo-240.webp 1x, /img/logo-480.webp 2x"
              width="240"
              height="86"
              alt="Elysium Global Holding"
              className={`w-auto transition-[height] duration-500 ease-[var(--ease-cine)] ${
                scrolled ? "h-9 sm:h-10" : "h-10 sm:h-12 lg:h-14"
              }`}
            />
          </Link>

          {/* Right: links + contact */}
          <div className="flex items-center justify-end gap-8" onMouseEnter={closePanel}>
            <nav aria-label="More" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {navRight.map((item) => (
                  <li key={item.to}>
                    <NavItem item={item} />
                  </li>
                ))}
              </ul>
            </nav>
            <Link to="/contact" className="btn btn-secondary !min-h-10 !px-5 !py-2 text-sm">
              Contact
            </Link>
          </div>
        </div>

        {/* Hairline: grey at rest, an orange line draws across once the page scrolls. */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-hair" />
        <span
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-px origin-left bg-orange transition-transform duration-700 ease-[var(--ease-cine)] ${
            scrolled ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <BrandsPanel open={panelOpen} id={panelId} onClose={closePanel} />
      </header>

      {/* Full-screen menu (phones and tablets). Outside <header> so its blur can't trap it. */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-50 overflow-y-auto bg-white lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col">
          <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center border-b border-hair">
            <button
              type="button"
              onClick={() => setMenuOn(null)}
              className="flex items-center gap-2 justify-self-start py-2 text-[0.95rem] text-ink"
            >
              <X aria-hidden size={20} strokeWidth={1.5} />
              Close
            </button>
            <img src="/img/logo-240.webp" width="240" height="86" alt="" className="h-10 w-auto" />
            <span />
          </div>
          <nav aria-label="Menu" className="py-6">
            <ul>
              {[{ to: "/", label: "Home" }, ...navLeft, ...navRight, { to: "/contact", label: "Contact" }].map((item) => (
                <li key={item.to} className="border-b border-hair">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3 font-display text-[2.3rem] leading-tight ${
                        isActive ? "text-orange-ink" : "text-ink"
                      }`
                    }
                  >
                    {item.label}
                    <ArrowUpRight aria-hidden size={22} strokeWidth={1.25} className="text-hair-strong" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-6 pb-10 sm:grid-cols-2">
            {directors.map((d) => (
              <div key={d.id}>
                <p className="font-display text-2xl">{d.name}</p>
                <p className="meta">{d.role}</p>
                <a href={telHref(d.phone)} className="mt-2 flex items-center gap-2.5 text-ink-soft">
                  <Phone aria-hidden size={16} className="text-orange-ink" strokeWidth={1.5} />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a href={`mailto:${d.email}`} className="mt-1 flex items-center gap-2.5 text-ink-soft [overflow-wrap:anywhere]">
                  <Mail aria-hidden size={16} className="shrink-0 text-orange-ink" strokeWidth={1.5} />
                  {d.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
