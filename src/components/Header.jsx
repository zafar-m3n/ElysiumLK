import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { companyLinks, directors, mainNav, telHref } from "@/data/site";
import { brands, ownBrands } from "@/data/content";
import { CubeMark } from "./Cube";
import { EmailText } from "@/components/EmailText";

// Closes a popover on outside pointer-down or Escape.
function useDismiss(open, close, ref) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && close();
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, ref]);
}

// A hover / focus / tap popover anchored to a trigger button.
function Popover({ label, trigger, active = false, align = "left", children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = useId();
  const { pathname } = useLocation();
  const close = () => setOpen(false);
  // When hovering has just opened the popover, the following click keeps it open
  // (instead of toggling it shut); on touch screens a tap still toggles.
  const openedByHover = useRef(false);
  useDismiss(open, close, ref);
  // Close when the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        close();
      }}
      onBlur={(e) => !ref.current.contains(e.relatedTarget) && close()}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (openedByHover.current) openedByHover.current = false;
          else setOpen((v) => !v);
        }}
        className={`group flex h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 font-medium transition-colors hover:text-ink aria-expanded:bg-mist ${
          active ? "text-ink" : "text-ink-soft"
        }`}
      >
        {trigger(active)}
      </button>
      <div
        id={id}
        role="group"
        aria-label={label}
        className={`absolute top-full z-[60] pt-2 transition-[opacity,translate] duration-200 ease-out ${
          align === "right" ? "right-0" : "left-0"
        } ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        {children}
      </div>
    </div>
  );
}

// "Directors" quick contact: both directors' phone and email.
function Directors() {
  return (
    <Popover
      label="Directors' contact details"
      align="right"
      trigger={() => (
        <>
          <Phone aria-hidden size={17} strokeWidth={1.75} className="text-orange-ink" />
          <span className="text-ink">Directors</span>
        </>
      )}
    >
      <ul className="w-[22rem] divide-y divide-line rounded-xl bg-white p-2 shadow-[0_20px_50px_-24px_rgba(26,28,32,0.4)] ring-1 ring-line">
        {directors.map((d) => (
          <li key={d.id} className="p-4">
            <p className="text-lg font-semibold text-ink">{d.name}</p>
            <p className="meta">{d.role}, Elysium Global Holding</p>
            <a href={telHref(d.phone)} className="mt-3 flex items-center gap-2.5 text-ink-soft hover:text-orange-ink">
              <Phone aria-hidden size={16} strokeWidth={1.75} className="text-orange-ink" />
              <span className="tabular">{d.phone}</span>
            </a>
            <a href={`mailto:${d.email}`} className="mt-1 flex items-center gap-2.5 text-ink-soft hover:text-orange-ink">
              <Mail aria-hidden size={16} strokeWidth={1.75} className="shrink-0 text-orange-ink" />
              <EmailText email={d.email} />
            </a>
          </li>
        ))}
      </ul>
    </Popover>
  );
}

// "Company" dropdown: About, Divisions and the COSRX story.
function CompanyMenu() {
  const { pathname } = useLocation();
  const active = companyLinks.some((l) => pathname.startsWith(l.to));
  return (
    <Popover
      label="Company pages"
      active={active}
      trigger={(on) => (
        <>
          <CubeMark
            tone={on ? "full" : "line"}
            className={`size-3.5 shrink-0 transition-opacity duration-300 ${on ? "" : "text-line-strong opacity-0 group-hover:opacity-100"}`}
          />
          Company
          <ChevronDown aria-hidden size={16} className="transition-transform duration-300 group-aria-expanded:rotate-180" />
        </>
      )}
    >
      <ul className="w-80 rounded-xl bg-white p-2 shadow-[0_20px_50px_-24px_rgba(26,28,32,0.4)] ring-1 ring-line">
        {companyLinks.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              className={({ isActive }) =>
                `flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-mist ${isActive ? "bg-orange-wash" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  <CubeMark tone={isActive ? "full" : "line"} className={`mt-1 size-4 shrink-0 ${isActive ? "" : "text-line-strong"}`} />
                  <span>
                    <span className="block font-semibold text-ink">{l.label}</span>
                    <span className="meta block">{l.note}</span>
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </Popover>
  );
}

function NavItem({ item }) {
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `group flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 font-medium transition-colors ${
          isActive ? "text-ink" : "text-ink-soft hover:text-ink"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <CubeMark
            tone={isActive ? "full" : "line"}
            className={`size-3.5 shrink-0 transition-opacity duration-300 ${
              isActive ? "opacity-100" : "text-line-strong opacity-0 group-hover:opacity-100"
            }`}
          />
          {item.label}
        </>
      )}
    </NavLink>
  );
}

// Large panel under the bar: the international brands and our own brands.
// Own brands come from `ownBrands`, so a new one appears here without touching the bar.
function BrandsPanel({ open, id, onClose }) {
  return (
    <div
      id={id}
      className={`absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_30px_60px_-40px_rgba(26,28,32,0.35)] transition-[opacity,translate] duration-300 ease-out lg:block ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <div className="container-x grid grid-cols-12 gap-10 py-10">
        <div className="col-span-7">
          <div className="flex items-baseline justify-between gap-6">
            <p className="text-2xl font-semibold tracking-tight text-ink">International brands</p>
            <Link to="/brands" onClick={onClose} className="link shrink-0">
              See all brands
            </Link>
          </div>
          <ul className="mt-5 grid grid-cols-4 gap-2">
            {brands.map((b) => (
              <li key={b.id}>
                <Link
                  to={`/brands#${b.id}`}
                  onClick={onClose}
                  className="relative grid h-16 place-items-center rounded-lg bg-white px-3 ring-1 ring-line transition-shadow hover:ring-orange xl:h-20"
                >
                  <img src={b.logo} alt={b.name} loading="lazy" className="max-h-7 w-auto max-w-[85%] object-contain" />
                  {b.exclusive && (
                    <span className="absolute right-2 top-2" title="Exclusive in Sri Lanka">
                      <CubeMark className="size-3" />
                      <span className="sr-only">Exclusive in Sri Lanka</span>
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-5">
          <p className="text-2xl font-semibold tracking-tight text-ink">Our own brands</p>
          <ul className="mt-5 grid gap-3">
            {ownBrands.map((b) => (
              <li key={b.id}>
                <Link
                  to={b.to}
                  onClick={onClose}
                  className="group grid grid-cols-[4.5rem_1fr] items-center gap-4 rounded-xl p-3 transition-[filter] hover:brightness-105"
                  style={{ background: b.panelColour, color: b.panelText }}
                >
                  <img src={b.thumb} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-md bg-white/20 object-cover" />
                  <span>
                    <span className="block text-lg font-semibold leading-tight">
                      {b.name} {b.product}
                    </span>
                    <span className="mt-1 block text-sm opacity-90">{b.panelNote}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// Phone menu group: a heading with its links.
function MenuGroup({ title, links }) {
  return (
    <div>
      <p className="meta border-b border-line pb-2 font-semibold">{title}</p>
      <ul>
        {links.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 border-b border-line py-3 text-2xl font-semibold tracking-tight ${
                  isActive ? "text-orange-ink" : "text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <CubeMark tone={isActive ? "full" : "line"} className={`size-4 ${isActive ? "" : "text-line-strong"}`} />
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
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
        setScrolled(window.scrollY > 8);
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
        onMouseLeave={closePanel}
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled || panelOpen ? "shadow-[0_1px_0_var(--color-line),0_10px_30px_-24px_rgba(26,28,32,0.5)]" : "shadow-[0_1px_0_var(--color-line)]"
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div className="container-x flex h-18 items-center justify-between gap-6 sm:h-20">
          <Link to="/" onMouseEnter={closePanel} aria-label="Elysium Global Holding, home" className="shrink-0">
            <img
              src="/img/logo-240.webp"
              srcSet="/img/logo-240.webp 1x, /img/logo-480.webp 2x"
              width="240"
              height="86"
              alt="Elysium Global Holding"
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                item.panel ? (
                  <li key={item.label} className="flex items-center" onMouseEnter={() => setPanelOn(pathname)}>
                    <NavItem item={item} />
                    <button
                      type="button"
                      aria-expanded={panelOpen}
                      aria-controls={panelId}
                      aria-label="Show all brands"
                      onClick={() => setPanelOn(panelOpen ? null : pathname)}
                      className="-ml-1.5 grid size-7 place-items-center rounded-md text-ink-soft hover:bg-mist hover:text-ink"
                    >
                      <ChevronDown aria-hidden size={16} className={`transition-transform duration-300 ${panelOpen ? "rotate-180" : ""}`} />
                    </button>
                  </li>
                ) : item.children ? (
                  <li key={item.label} onMouseEnter={closePanel}>
                    <CompanyMenu />
                  </li>
                ) : (
                  <li key={item.label} onMouseEnter={closePanel}>
                    <NavItem item={item} />
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex" onMouseEnter={closePanel}>
            <Directors />
            <Link to="/contact?topic=partnership" className="btn btn-primary !min-h-11 !px-4">
              Partner with us
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOn(pathname)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="flex h-11 items-center gap-2.5 rounded-lg px-3 font-medium text-ink hover:bg-mist lg:hidden"
          >
            <CubeMark className="size-5" />
            Menu
          </button>
        </div>
        <BrandsPanel open={panelOpen} id={panelId} onClose={closePanel} />
      </header>

      {/* Full-screen menu (phones and tablets). Outside <header> so its blur can't trap it. */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        className="iso-grid fixed inset-0 z-50 overflow-y-auto bg-white lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col bg-white/90">
          <div className="flex h-18 items-center justify-between border-b border-line sm:h-20">
            <img src="/img/logo-240.webp" width="240" height="86" alt="" className="h-11 w-auto sm:h-12" />
            <button
              type="button"
              onClick={() => setMenuOn(null)}
              className="flex h-11 items-center gap-2 rounded-lg px-3 font-medium text-ink hover:bg-mist"
            >
              <X aria-hidden size={20} strokeWidth={1.75} />
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="grid gap-8 py-6 sm:grid-cols-2 sm:gap-x-10">
            <MenuGroup
              title="Brands"
              links={[{ to: "/brands", label: "All brands" }, ...ownBrands.map((b) => ({ to: b.to, label: `${b.name} ${b.product}` }))]}
            />
            <div className="grid gap-8">
              <MenuGroup
                title="Elysium"
                links={[
                  { to: "/", label: "Home" },
                  { to: "/services", label: "Services" },
                  { to: "/contact", label: "Contact" },
                ]}
              />
              <MenuGroup title="Company" links={companyLinks} />
            </div>
          </nav>
          <div className="mt-auto grid gap-6 pb-8 sm:grid-cols-2">
            {directors.map((d) => (
              <div key={d.id} className="rounded-xl bg-mist p-5">
                <p className="text-lg font-semibold">{d.name}</p>
                <p className="meta">{d.role}</p>
                <a href={telHref(d.phone)} className="mt-3 flex items-center gap-2.5 text-ink-soft">
                  <Phone aria-hidden size={16} strokeWidth={1.75} className="text-orange-ink" />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a href={`mailto:${d.email}`} className="mt-1 flex items-center gap-2.5 text-ink-soft">
                  <Mail aria-hidden size={16} strokeWidth={1.75} className="shrink-0 text-orange-ink" />
                  <EmailText email={d.email} />
                </a>
              </div>
            ))}
          </div>
          <Link to="/contact?topic=partnership" className="btn btn-primary mb-8 w-full sm:w-auto sm:self-start">
            Partner with us
          </Link>
        </div>
      </div>
    </>
  );
}
