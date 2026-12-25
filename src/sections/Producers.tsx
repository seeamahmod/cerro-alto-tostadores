import { Link } from "react-router-dom";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";
import { RailButtons } from "../components/RailButtons";
import { homeProducers, type Producer } from "../data/producers";
import { metres } from "../lib/money";
import { useRail } from "../lib/useRail";

export const producerLine = (p: Producer) => p.line ?? `${p.farm} · ${p.place} · ${metres(p.altitude!)}`;

export function Producers() {
  const { rail, controls } = useRail<HTMLUListElement>();

  return (
    <section data-section="05" aria-labelledby="producers-title" className="on-dark section-y overflow-x-clip bg-ink">
      <div className="flex flex-col gap-10 lg:gap-14">
        <div className="wrap flex items-end justify-between gap-6">
          <div className="flex max-w-180 flex-col gap-6">
            <Eyebrow className="text-clay">№ 03 · Producers</Eyebrow>
            <h2 id="producers-title" className="title-lg">Meet the farmers who grow your coffee</h2>
          </div>
          <RailButtons {...controls} label="producers" className="hidden md:flex" />
        </div>
        <ul ref={rail} className="rail relative gap-4 md:gap-6">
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
        <RailButtons {...controls} label="producers" className="wrap flex md:hidden" />
      </div>
    </section>
  );
}
