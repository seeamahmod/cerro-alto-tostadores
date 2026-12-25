import { Link } from "react-router-dom";
import { ButtonLink } from "../components/Button";
import { CoffeeRow } from "../components/CoffeeRow";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";
import { RailButtons } from "../components/RailButtons";
import { coffees } from "../data/coffees";
import { useRail } from "../lib/useRail";

/** Rows on one page of the list. */
const ROWS = 3;
const lists = Array.from({ length: Math.ceil(coffees.length / ROWS) }, (_, i) => coffees.slice(i * ROWS, (i + 1) * ROWS));

export function Shop() {
  const { rail, controls } = useRail<HTMLDivElement>();
  return (
    <section data-section="06" aria-labelledby="shop-title" className="on-cream section-y overflow-x-clip">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-180 flex-col gap-6">
            <Eyebrow className="text-clay">№ 04 · This month’s coffees</Eyebrow>
            <h2 id="shop-title" className="title-lg">Fresh roasted Colombian coffee beans, ready to brew</h2>
          </div>
          <div className="flex max-w-90 flex-col gap-6">
            <RailButtons {...controls} label="coffees" ground="cream" className="hidden lg:flex lg:justify-end" />
            <p className="text-muted">Every bag is 340 g, whole bean or ground to order. Free delivery in Colombia over COP 120,000, and we ship to 28 countries.</p>
          </div>
        </div>
        <div ref={rail} role="group" aria-label="This month’s coffees" className="rail-in items-start gap-4">
          {lists.map((list, page) => (
            <ul key={list[0].slug} data-stagger={page ? undefined : ""} className="w-[calc(100%-28px)] shrink-0 snap-start border-t border-line lg:w-full">
              {list.map((c, i) => (
                <li key={c.slug} className="relative border-b border-line desk:pl-12">
                  <span aria-hidden="true" className="absolute top-1/2 left-0 hidden -translate-y-1/2 text-[14px] leading-none font-medium text-muted desk:block">0{page * ROWS + i + 1}</span>
                  <CoffeeRow coffee={c} lead={null} photo={<Photo still name={c.photo.name} alt={c.photo.alt} className="aspect-square" />} />
                </li>
              ))}
            </ul>
          ))}
        </div>
        <RailButtons {...controls} label="coffees" ground="cream" className="flex lg:hidden" />
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p>
            <Link to="/taste-quiz" className="text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-current">Not sure which one? Take our 60 second taste quiz.</Link>
          </p>
          <ButtonLink to="/coffees" arrow className="max-sm:w-full">Shop all 9 Colombian coffees</ButtonLink>
        </div>
      </div>
    </section>
  );
}
