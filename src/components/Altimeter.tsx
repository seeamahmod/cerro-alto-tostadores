import { useRef, type ReactNode } from "react";
import { regions } from "../data/regions";
import { HIGH, LOW, share } from "../lib/altitude";
import { metres } from "../lib/money";
import { prefersReducedMotion, ScrollTrigger, useBrowserLayoutEffect } from "../lib/motion";

const ticks = Array.from({ length: 12 }, (_, i) => LOW + i * 100);
const labelled = (t: number) => (t - LOW) % 300 === 0 || t === HIGH;

/**
 * A tall altitude scale that stays in view while its children scroll by.
 * Children carry data-low and data-high: the needle moves between those altitudes as each one passes.
 */
export function Altimeter({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const needle = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const readings = useRef<(HTMLSpanElement | null)[]>([]);

  useBrowserLayoutEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    const stops = Array.from(el.querySelectorAll<HTMLElement>("[data-low]"));
    let points: [number, number][] = [];
    const measure = () => {
      points = [[0, LOW]];
      stops.forEach((s) => {
        const top = s.getBoundingClientRect().top + window.scrollY;
        points.push([top + s.offsetHeight * 0.15, Number(s.dataset.low)], [top + s.offsetHeight * 0.85, Number(s.dataset.high)]);
      });
      points[0][0] = points[1][0] - window.innerHeight * 0.6;
    };
    const place = () => {
      if (!points.length) measure();
      const eye = window.scrollY + window.innerHeight * 0.55;
      const i = points.findIndex(([y]) => y >= eye);
      const [y1, m1] = points[i === -1 ? points.length - 1 : i];
      const [y0, m0] = points[Math.max(0, (i === -1 ? points.length : i) - 1)];
      const m = eye <= points[0][0] ? LOW : y1 === y0 ? m1 : m0 + (m1 - m0) * Math.min(1, (eye - y0) / (y1 - y0));
      needle.current!.style.transform = `translate3d(0, ${-share(m) * needle.current!.parentElement!.offsetHeight}px, 0)`;
      bar.current!.style.transform = `scaleX(${share(m)})`;
      readings.current.forEach((r) => r && (r.textContent = metres(Math.round(m / 10) * 10)));
    };
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onRefresh: () => {
        measure();
        place();
      },
      onUpdate: place,
    });
    return () => trigger.kill();
  }, []);

  return (
    <div ref={box} className="relative lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 desk:gap-24">
      <div aria-hidden="true" className="sticky top-0 z-10 -mx-5 bg-ink px-5 py-3 md:-mx-8 md:px-8 lg:hidden">
        <div className="fx-only">
          <div className="flex items-baseline justify-between">
            <span className="text-[14px] text-muted">You are at</span>
            <span ref={(r) => void (readings.current[0] = r)} className="font-display text-[22px] leading-none">1,200 m</span>
          </div>
          <span className="mt-2.5 block h-px bg-cream/20">
            <span ref={bar} className="block h-px origin-left scale-x-0 bg-clay" />
          </span>
        </div>
      </div>
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-[14vh] h-[72vh] min-h-110">
          <div className="absolute inset-y-0 left-0 w-full">
            {ticks.map((t) => (
              <span key={t} className="absolute left-0 flex -translate-y-1/2 items-center gap-3 text-[12px] leading-none text-muted" style={{ top: `${(1 - share(t)) * 100}%` }}>
                <span className={`h-px bg-cream/30 ${labelled(t) ? "w-7" : "w-3.5"}`} />
                {labelled(t) && metres(t)}
              </span>
            ))}
            {regions.map((r, i) => (
              <span key={r.id} className="absolute w-px bg-clay" style={{ left: 112 + i * 14, top: `${(1 - share(r.high)) * 100}%`, bottom: `${share(r.low) * 100}%` }} />
            ))}
            <div ref={needle} className="fx-only absolute bottom-0 left-0 w-full will-change-transform">
              <span className="absolute left-0 h-px w-38 bg-cream" />
              <span ref={(r) => void (readings.current[1] = r)} className="absolute left-41 -translate-y-1/2 font-display text-[26px] leading-none whitespace-nowrap tabular-nums">1,200 m</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-20 pt-6 lg:gap-36 lg:pt-0">{children}</div>
    </div>
  );
}
