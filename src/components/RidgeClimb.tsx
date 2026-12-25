import { useRef } from "react";
import { altitudeAt, share } from "../lib/altitude";
import { metres } from "../lib/money";
import { prefersReducedMotion, ScrollTrigger, useBrowserLayoutEffect } from "../lib/motion";
import { Ridge } from "./Ridge";

/** A ridge line across the top of a section. While the section scrolls by, a marker climbs it and reads the altitude. */
export function RidgeClimb() {
  const box = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const walked = useRef<HTMLDivElement>(null);

  useBrowserLayoutEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    let width = 0;
    let height = 0;
    const place = (progress: number) => {
      const m = altitudeAt(progress);
      marker.current!.style.transform = `translate3d(${progress * width}px, ${(1 - share(m)) * height}px, 0)`;
      walked.current!.style.clipPath = `inset(-20% ${(1 - progress) * 100}% -20% 0)`;
      label.current!.textContent = metres(Math.round(m / 10) * 10);
      // The reading slides from right to left of the marker, so it never leaves the screen.
      label.current!.style.transform = `translateX(${-progress * 100}%)`;
    };
    const trigger = ScrollTrigger.create({
      trigger: el.closest("section"),
      start: "top 85%",
      end: "bottom 60%",
      scrub: true,
      onRefresh: (self) => {
        ({ width, height } = el.getBoundingClientRect());
        place(self.progress);
      },
      onUpdate: (self) => place(self.progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="fx-only pointer-events-none absolute inset-x-0 top-9 h-7 text-fg md:h-11 lg:top-11 lg:h-15">
      <Ridge className="opacity-16" />
      <div ref={walked} className="absolute inset-0 text-clay" style={{ clipPath: "inset(-20% 100% -20% 0)" }}>
        <Ridge />
      </div>
      <div ref={marker} className="absolute top-0 left-0 will-change-transform">
        <span className="absolute -top-1 -left-1 size-2 rounded-full bg-clay ring-4 ring-clay/25" />
        <span ref={label} className="absolute bottom-3 left-0 block font-display text-[18px] leading-none whitespace-nowrap tabular-nums lg:text-[22px]">1,200 m</span>
      </div>
    </div>
  );
}
