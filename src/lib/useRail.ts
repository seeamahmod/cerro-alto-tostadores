import { useEffect, useRef, useState, type KeyboardEvent } from "react";

/** A sideways list with buttons: which end it is at, and how to move it by one card. */
export function useRail<T extends HTMLElement>() {
  const rail = useRef<T>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const check = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const move = (direction: number) => {
    const el = rail.current!;
    const [first, second] = Array.from(el.children, (c) => (c as HTMLElement).offsetLeft);
    el.scrollBy({ left: direction * (second - first), behavior: "smooth" });
  };

  /** For rails without links inside, where the list itself takes the focus. */
  const onKeyDown = (e: KeyboardEvent) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!direction) return;
    e.preventDefault();
    move(direction);
  };

  return { rail, controls: { edge, move }, onKeyDown };
}
