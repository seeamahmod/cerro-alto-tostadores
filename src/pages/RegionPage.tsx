import { Link, useParams } from "react-router-dom";
import { BackLink } from "../components/BackLink";
import { BagPhoto } from "../components/BagPhoto";
import { HarvestCalendar, HarvestLegend } from "../components/HarvestCalendar";
import { Photo } from "../components/Img";
import { RidgeMark } from "../components/Ridge";
import { coffees } from "../data/coffees";
import { farmers } from "../data/producers";
import { regions } from "../data/regions";
import { distanceAt } from "../lib/altitude";
import { cop, metres, number } from "../lib/money";
import NotFound from "./NotFound";

export default function RegionPage() {
  const { region: id } = useParams();
  const r = regions.find((x) => x.id === id);
  if (!r) return <NotFound />;
  const shelf = coffees.filter((c) => c.region === r.id);
  const people = farmers.filter((p) => p.region === r.id);

  return (
    <>
      <section className="on-dark bg-ink pt-28 lg:pt-36">
        <div className="wrap flex flex-col gap-6">
          <BackLink to="/origins">All origins</BackLink>
          <h1 className="font-display text-[clamp(4rem,1rem+14vw,14rem)] leading-[0.86] font-light tracking-[-0.045em]">{r.name}<span className="sr-only"> coffee</span></h1>
        </div>
        <div className="wrap mt-10 grid items-end gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <Photo name={r.image} alt={r.alt} position={r.position} priority drift={0.7} className="aspect-4/3 lg:aspect-3/2" />
          <div className="flex flex-col gap-7 pb-2">
            <p className="title-md">{r.taste}</p>
            <p className="lead text-muted">{r.intro}</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
              <div><dt className="text-[14px] text-muted">Altitude</dt><dd className="mt-1 font-medium">{number(r.low)} to {metres(r.high)}</dd></div>
              <div><dt className="text-[14px] text-muted">Farms we buy from</dt><dd className="mt-1 font-medium">{r.farms}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section aria-label={`Growing coffee in ${r.name}`} className="on-dark section-y bg-ink">
        <ol data-stagger className="wrap grid gap-x-6 gap-y-12 lg:grid-cols-3 lg:gap-x-16">
          {r.ground.map((g) => (
            <li key={g.title} className="flex flex-col gap-4 border-t border-line pt-7">
              <h2 className="title-sm">{g.title}</h2>
              <p className="text-muted">{g.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="season-title" className="on-dark section-y bg-coffee">
        <div className="wrap flex flex-col gap-12">
          <div className="grid items-end gap-x-24 gap-y-6 lg:grid-cols-2">
            <h2 id="season-title" className="title-lg">When {r.name} picks</h2>
            <p className="text-muted">{r.season}</p>
          </div>
          <HarvestCalendar show={[r]} tall />
          <HarvestLegend mitaca={Object.values(r.harvest).includes("mitaca")} />
        </div>
      </section>
      <section aria-labelledby="shelf-title" className="on-cream section-y">
        <div className="wrap flex flex-col gap-12">
          <h2 id="shelf-title" className="title-lg">On the shelf from {r.name}</h2>
          <ul className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 ${shelf.length === 4 ? "lg:grid-cols-4" : shelf.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {shelf.map((c) => (
              <li key={c.slug} className="group relative flex flex-col gap-4">
                <BagPhoto coffee={c} />
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="title-xs"><Link to={`/coffees/${c.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">{c.name}</Link></h3>
                  <p className="whitespace-nowrap text-muted">{cop(c.price)}</p>
                </div>
                <p className="-mt-2 text-muted">{c.notes.join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="people-title" className="on-dark section-y bg-ink">
        <div className="wrap grid gap-x-24 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <h2 id="people-title" className="title-lg">Three of the {r.farms} farms</h2>
          <ul className="flex flex-col gap-14">
            {people.map((p) => (
              <li key={p.slug} className="group relative grid items-center gap-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
                <Photo name={p.image} alt={p.alt} className="aspect-4/5 max-sm:max-w-50" position="object-top" />
                <div className="flex flex-col gap-3">
                  <h3 className="title-sm"><Link to={`/producers/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-clay-soft">{p.name}</Link></h3>
                  <p className="text-muted">{p.farm}, {p.place}</p>
                  <RidgeMark distance={distanceAt(p.altitude!)} label={metres(p.altitude!)} className="mt-3 mb-8 h-14" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
