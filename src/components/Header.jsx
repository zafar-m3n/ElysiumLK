import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Mail, Menu, Phone, X } from "lucide-react";
import { directors, nav, telHref } from "@/data/site";

function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="Elysium Global Holding, home">
      <img
        src="/img/logo-240.webp"
        srcSet="/img/logo-240.webp 1x, /img/logo-480.webp 2x"
        width="240"
        height="86"
        alt="Elysium Global Holding"
        className="h-11 w-auto sm:h-12"
      />
    </Link>
  );
}

// Quick contact for a director: shows name, phone and email on hover, focus or tap.
function DirectorContact({ person }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = useId();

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
  }, [open]);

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
        aria-label={`Contact ${person.name}, ${person.role}`}
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        className="grid size-10 place-items-center rounded-full border-[1.5px] border-ink font-cond text-[1.05rem] font-semibold tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper aria-expanded:border-stamp-ink aria-expanded:bg-stamp-ink aria-expanded:text-white"
      >
        {person.initials}
      </button>
      <div
        id={id}
        role="group"
        aria-label={`${person.name} contact details`}
        className={`absolute right-0 top-full z-50 pt-3 transition-[opacity,translate] duration-200 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="sheet w-76 p-5">
          <div className="doc-head !text-[0.95rem]">
            <span>Contact on file</span>
            <span className="ref">{person.role}</span>
          </div>
          <p className="font-display mt-3 text-2xl text-ink">{person.name}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={telHref(person.phone)} className="flex items-center gap-2.5 text-ink-soft hover:text-ink">
                <Phone aria-hidden size={16} className="text-stamp-ink" strokeWidth={1.75} />
                <span className="tabular">{person.phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${person.email}`} className="flex items-center gap-2.5 [overflow-wrap:anywhere] text-ink-soft hover:text-ink">
                <Mail aria-hidden size={16} className="shrink-0 text-stamp-ink" strokeWidth={1.75} />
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
  `relative whitespace-nowrap py-2 font-cond text-[1.12rem] font-medium tracking-[0.02em] transition-colors ${
    isActive
      ? "text-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-[3px] after:bg-stamp"
      : "text-ink-soft hover:text-ink"
  }`;

export default function Header() {
  const { pathname } = useLocation();
  // The menu is open only on the page where it was opened, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const menuOpen = openOn === pathname;
  const setMenuOpen = (next) => setOpenOn((typeof next === "function" ? next(menuOpen) : next) ? pathname : null);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md supports-[backdrop-filter]:bg-paper/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-x flex h-18 items-center justify-between gap-4 sm:h-20 xl:gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {directors.map((d) => (
            <DirectorContact key={d.id} person={d} />
          ))}
          <Link to="/contact?topic=partnership" className="btn btn-primary ml-2 !min-h-10 whitespace-nowrap !px-5 !py-2 !text-[1.05rem]">
            Partner with us
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-full text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X aria-hidden size={26} strokeWidth={1.6} /> : <Menu aria-hidden size={26} strokeWidth={1.6} />}
        </button>
      </div>
    </header>

      {/* Outside <header>: its backdrop blur would otherwise trap this fixed panel inside the bar. */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-18 z-40 overflow-y-auto border-t border-rule bg-paper sm:top-20 lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col py-6">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-rule border-b border-rule">
              <li>
                <NavLink to="/" end className="block py-4 font-display text-3xl text-ink">
                  Home
                </NavLink>
              </li>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `block py-4 font-display text-3xl ${isActive ? "text-stamp-ink" : "text-ink"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {directors.map((d) => (
              <div key={d.id}>
                <p className="font-semibold">{d.name}</p>
                <p className="text-sm text-mute">{d.role}</p>
                <a href={telHref(d.phone)} className="mt-2 flex items-center gap-2.5 text-ink-soft">
                  <Phone aria-hidden size={16} className="text-stamp-ink" strokeWidth={1.75} />
                  <span className="tabular">{d.phone}</span>
                </a>
                <a href={`mailto:${d.email}`} className="mt-1 flex items-center gap-2.5 [overflow-wrap:anywhere] text-ink-soft">
                  <Mail aria-hidden size={16} className="shrink-0 text-stamp-ink" strokeWidth={1.75} />
                  {d.email}
                </a>
              </div>
            ))}
          </div>

          <Link to="/contact?topic=partnership" className="btn btn-primary mt-auto w-full sm:w-auto sm:self-start">
            Partner with us
          </Link>
        </div>
      </div>
    </>
  );
}
