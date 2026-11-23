import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { StampDefs } from "./Stamp";
import { findRoute } from "@/data/seo";

// Keeps the document head in step with client-side navigation.
// (Each page's full head is also written into its static HTML at build time.)
function useHead(pathname) {
  useEffect(() => {
    const route = findRoute(pathname);
    document.title = route.title;
    const set = (selector, attr, value) => {
      const el = document.head.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", route.description);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(route.path, canonical.href).href;
  }, [pathname]);
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useHead(pathname);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <StampDefs />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
