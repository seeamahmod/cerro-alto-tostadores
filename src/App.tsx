import { Suspense, useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Notice } from "./components/Notice";
import { metaFor } from "./data/seo";
import { useLenis, useScrollFx } from "./lib/motion";
import { RoutePage, routes } from "./routes";

/** Starts each page at the top, or at the anchor in the link. A visitor who scrolled before the script arrived is left alone. */
function useScrollStart() {
  const { pathname, hash, key } = useLocation();
  const lenis = useLenis();
  const handled = useRef<string | null>(null);
  const visit = hash ? pathname + hash + key : pathname;
  useEffect(() => {
    if (handled.current === visit) return;
    const landing = handled.current === null;
    handled.current = visit;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (landing && !target) return;
    const top = target ? target.getBoundingClientRect().top + window.scrollY - 20 : 0;
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo(0, top);
  }, [visit, hash, lenis]);
}

function Site() {
  const { pathname } = useLocation();
  const page = useRef<HTMLDivElement>(null);
  const meta = metaFor(pathname);

  useScrollStart();
  useScrollFx(page, pathname);
  useEffect(() => {
    document.title = meta.title;
  }, [meta]);

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-60 -translate-y-24 rounded-full bg-cream px-6 py-3 font-semibold text-ink focus:translate-y-0">Skip to content</a>
      <Header />
      <div ref={page} key={pathname}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            {routes.map((route) => <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />)}
          </Routes>
        </main>
        <Footer />
      </div>
      <Notice />
    </>
  );
}

export const App = () => (
  <Suspense>
    <Site />
  </Suspense>
);
