import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: "power3.out", duration: 1 });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Layout effect in the browser, nothing on the server. */
export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Smooth scroll: Lenis runs on the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* Scroll effects set in the markup, named after the hints in the Figma layers:
   data-parallax-img="0.8"  photo drifts inside its frame
   data-parallax="1.2"      the element itself drifts up
   data-scale               photo settles from 110% to its real size
   data-reveal              rises into place once
   data-stagger             children rise one after another
   data-ripen               harvest cells ripen month by month, green to cherry red to terracotta */

const all = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
const passing = (trigger: Element) => ({ trigger, start: "top bottom", end: "bottom top", scrub: true });
const once = (trigger: Element, start = "top 88%") => ({ trigger, start, once: true });
/** What is already on screen stays put: hiding it again would only flicker. */
const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

function setupPhotos(root: HTMLElement) {
  all(root, "[data-parallax-img]").forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    const drift = () => Math.round((1 - Number(frame.dataset.parallaxImg)) * frame.offsetHeight * 0.08);
    const fit = () => gsap.set(img, { top: -drift(), height: frame.offsetHeight + drift() * 2 });
    fit();
    gsap.fromTo(img, { y: () => -drift() }, { y: () => drift(), ease: "none", scrollTrigger: { ...passing(frame), invalidateOnRefresh: true, onRefreshInit: fit } });
  });

  all(root, "[data-scale]").forEach((frame) => {
    const img = frame.querySelector("img");
    if (img) gsap.fromTo(img, { scale: 1.1, transformOrigin: "50% 0%" }, { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center center", scrub: true } });
  });

  all(root, "[data-parallax]").forEach((el) => {
    gsap.fromTo(el, { y: 0 }, { y: (1 - Number(el.dataset.parallax)) * 160, ease: "none", scrollTrigger: passing(el) });
  });
}

function setupEntrances(root: HTMLElement) {
  all(root, "[data-reveal]").filter(below).forEach((el) => {
    gsap.from(el, { y: 36, opacity: 0, clearProps: "transform,opacity", scrollTrigger: once(el) });
  });
  all(root, "[data-stagger]").filter(below).forEach((el) => {
    gsap.from(el.children, { y: 36, opacity: 0, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: once(el, "top 84%") });
  });
}

function setupHarvest(root: HTMLElement) {
  all(root, "[data-ripen]").forEach((calendar) => {
    const cells = all(calendar, "[data-month]");
    const leaves = cells.map((c) => c.children[1]);
    const cherries = cells.map((c) => c.children[0]);
    const at = (i: number) => Number(cells[i].dataset.month) * 0.16;
    gsap.set([leaves, cherries], { opacity: 1 });
    gsap.timeline({ scrollTrigger: once(calendar, "top 78%"), defaults: { ease: "sine.inOut", duration: 0.7 } })
      .to(leaves, { opacity: 0, stagger: at }, 0.2)
      .to(cherries, { opacity: 0, stagger: at }, 1);
  });
}

/** Wires every effect inside `root` and starts over when `key` (the route) changes. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useBrowserLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      setupPhotos(root);
      setupEntrances(root);
      setupHarvest(root);
    }, root);

    // Fonts and late photos change the layout.
    let timer = 0;
    const refresh = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    document.fonts.ready.then(refresh);
    root.addEventListener("load", refresh, true);

    return () => {
      clearTimeout(timer);
      root.removeEventListener("load", refresh, true);
      ctx.revert();
    };
  }, [rootRef, key]);
}
