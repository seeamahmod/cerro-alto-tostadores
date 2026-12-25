import { Link } from "react-router-dom";
import { Altimeter } from "../components/Altimeter";
import { TextLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";
import { HarvestCalendar, HarvestLegend } from "../components/HarvestCalendar";
import { Photo } from "../components/Img";
import { coffees } from "../data/coffees";
import { regions } from "../data/regions";
import { metres, number } from "../lib/money";

/** From the lowest region to the highest, so the page walks uphill. */
const uphill = [...regions].sort((a, b) => a.low - b.low);

export default function OriginsPage() {
  return (
    <>
      <section className="on-dark relative flex min-h-150 flex-col justify-end overflow-hidden bg-ink pt-40 pb-14 lg:min-h-[88svh] lg:pb-20">
        <Photo name="cloud" alt="Mist lifting off a green mountain forest" priority drift={0.6} className="absolute! inset-0 rounded-none" />
        <div aria-hidden="true" className="mist fx-only pointer-events-none absolute inset-0 opacity-60!"><span /><span /><span /></div>
        <div className="absolute inset-0 bg-linear-to-b from-ink/45 via-ink/20 to-ink" />
        <div className="wrap relative flex flex-col gap-6">
          <Eyebrow className="text-cream">Origins</Eyebrow>
          <h1 className="title-hero max-w-280">Climb through three coffee regions</h1>
          <p className="lead max-w-150 text-cream/80">Medellín lies at about 1,500 m. Our lowest farm is a little higher and our highest is up at 2,280 m. Scroll, and mind your step.</p>
        </div>
      </section>
      <section aria-label="The three regions" className="on-dark bg-ink pt-10 pb-20 lg:pt-24 lg:pb-36">
        <div className="wrap">
          <Altimeter>
            {uphill.map((r) => (
              <article key={r.id} data-low={r.low} data-high={r.high} className="grid items-center gap-8 desk:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] desk:gap-16">
                <Link to={`/origins/${r.id}`} tabIndex={-1} aria-hidden="true"><Photo name={r.image} alt={r.alt} position={r.position} className="aspect-4/3 desk:aspect-4/5" /></Link>
                <div className="flex flex-col items-start gap-6">
                  <p className="eyebrow text-accent">{number(r.low)} to {metres(r.high)}</p>
                  <h2 className="title-xl">{r.name}</h2>
                  <p className="font-display text-[24px] leading-[1.3] font-light italic">{r.taste}</p>
                  <p className="text-muted">{r.intro}</p>
                  <p className="text-muted">{r.farms} farms around {r.towns}, {coffees.filter((c) => c.region === r.id).length} coffees on the shelf.</p>
                  <TextLink to={`/origins/${r.id}`}>Explore {r.name}</TextLink>
                </div>
              </article>
            ))}
          </Altimeter>
        </div>
      </section>
      <section id="harvest" aria-labelledby="harvest-title" className="on-dark section-y bg-coffee">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="harvest-title" className="title-lg max-w-170">Something is ripe almost all year</h2>
            <p className="max-w-110 text-muted">These are the months in which our own 41 farms pick. Timing moves with the rain and from valley to valley, so other calendars for the same departments can look different.</p>
          </div>
          <HarvestCalendar tall />
          <HarvestLegend />
        </div>
      </section>
    </>
  );
}
