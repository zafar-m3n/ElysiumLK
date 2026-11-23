import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { findRoute } from "@/data/seo";

// Keeps the document head in step with client-side navigation.
// (Each page's full head is also written into its static HTML at build time.)
function useHead(pathname) {
  useEffect(() => {
    const route = findRoute(pathname);
    document.title = route.title;
    const description = document.head.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", route.description);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(route.path, canonical.href).href;
  }, [pathname]);
}

// Cinematic photo reveals: photos still below the fold are clipped, then unveil as they arrive.
// Photos already on screen, and everything when motion is reduced, are left untouched.
function useReveal(pathname) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = [...document.querySelectorAll(".reveal:not([data-reveal])")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    els.forEach((el) => el.setAttribute("data-reveal", "armed"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-reveal", "in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useHead(pathname);
  useReveal(pathname);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
