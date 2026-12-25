import { Eyebrow } from "../components/Eyebrow";
import { RailButtons } from "../components/RailButtons";
import { reviews } from "../data/reviews";
import { useRail } from "../lib/useRail";

export function Reviews() {
  const { rail, controls, onKeyDown } = useRail<HTMLUListElement>();
  return (
    <section data-section="09" aria-labelledby="reviews-title" className="on-dark section-y overflow-x-clip bg-coffee">
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <div className="relative">
          <div className="mx-auto flex max-w-190 flex-col items-center gap-6 text-center">
            <Eyebrow className="text-clay">№ 07 · Reviews</Eyebrow>
            <h2 id="reviews-title" className="title-lg">What cafés and home brewers say about our coffee</h2>
          </div>
          <RailButtons {...controls} label="reviews" className="absolute right-0 bottom-0 hidden desk:flex" />
        </div>
        <ul ref={rail} data-stagger tabIndex={0} onKeyDown={onKeyDown} aria-label="Reviews" className="rail-in gap-x-6">
          {reviews.map((r) => (
            <li key={r.name} className="w-[82%] shrink-0 snap-start md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
              <figure className="flex h-full flex-col gap-6 border-t border-cream/20 pt-8">
                <span aria-hidden="true" className="h-9.5 font-display text-[64px] leading-[0.6] font-light text-clay">“</span>
                <blockquote className="font-display text-[22px] leading-[1.4] font-light lg:text-[24px]">{r.text}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-cream/10 text-[14px] leading-none font-semibold">{r.initials}</span>
                  <span className="flex flex-col gap-1">
                    <span className="leading-[1.2] font-semibold">{r.name}</span>
                    <span className="text-[14px] leading-[1.4] text-muted">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <RailButtons {...controls} label="reviews" className="flex justify-center desk:hidden" />
      </div>
    </section>
  );
}
