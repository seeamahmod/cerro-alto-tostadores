import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Eyebrow } from "../components/Eyebrow";
import { ArrowLeft, ArrowRight } from "../components/icons";
import { Photo } from "../components/Img";
import { homeProducers, type Producer } from "../data/producers";
import { metres } from "../lib/money";

export const producerLine = (p: Producer) => p.line ?? `${p.farm} · ${p.place} · ${metres(p.altitude!)}`;

const arrow = "grid size-13 place-items-center rounded-full border transition-colors duration-300";

export function Producers() {
  const rail = useRef<HTMLUListElement>(null);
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

  const move = (direction: number) => rail.current?.scrollBy({ left: direction * 376, behavior: "smooth" });
  const look = (off: boolean) => (off ? "border-cream/36 text-cream/50" : "border-cream bg-cream text-ink hover:bg-white");

  return (
    <section data-section="05" aria-labelledby="producers-title" className="on-dark section-y overflow-x-clip bg-ink">
      <div className="flex flex-col gap-10 lg:gap-14">
        <div className="wrap flex items-end justify-between gap-6">
          <div className="flex max-w-180 flex-col gap-6">
            <Eyebrow className="text-clay">№ 03 · Producers</Eyebrow>
            <h2 id="producers-title" className="title-lg">Meet the farmers who grow your coffee</h2>
          </div>
          <div className="hidden gap-3 md:flex">
            <button type="button" aria-label="Previous producers" aria-disabled={edge.start} onClick={() => move(-1)} className={`${arrow} ${look(edge.start)}`}><ArrowLeft /></button>
            <button type="button" aria-label="Next producers" aria-disabled={edge.end} onClick={() => move(1)} className={`${arrow} ${look(edge.end)}`}><ArrowRight /></button>
          </div>
        </div>
        <ul ref={rail} className="rail gap-4 md:gap-6">
          {homeProducers.map((p) => (
            <li key={p.slug} className="w-[78vw] max-w-88 shrink-0 snap-start">
              <article className="group relative flex flex-col gap-5">
                <Photo name={p.image} alt={p.alt} className="aspect-4/5" />
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[28px] leading-[1.2]">
                    <Link to={`/producers/${p.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-clay-soft">{p.name}</Link>
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-muted">{producerLine(p)}</p>
                </div>
                <blockquote className="font-display text-[18px] leading-[1.4] font-light text-cream/84 italic">“{p.quote}”</blockquote>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
