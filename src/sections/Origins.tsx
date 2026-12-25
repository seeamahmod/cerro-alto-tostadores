import { Link } from "react-router-dom";
import { Eyebrow } from "../components/Eyebrow";
import { HarvestCalendar, HarvestLegend } from "../components/HarvestCalendar";
import { Photo } from "../components/Img";
import { RidgeClimb } from "../components/RidgeClimb";
import { region, type Region } from "../data/regions";
import { metres, number } from "../lib/money";

export const span = (r: Region) => `${r.name} · ${number(r.low)} to ${metres(r.high)}`;

const PhotoTile = ({ region: r }: { region: Region }) => (
  <article className="group relative flex h-105 flex-col justify-end overflow-hidden rounded-card lg:h-130">
    <Photo name={r.image} alt={r.alt} className="absolute! inset-0" />
    <div className="absolute inset-0 bg-linear-to-b from-ink/0 from-30% to-ink/86" />
    <div className="relative flex flex-col gap-3 p-6 lg:p-8">
      <p className="eyebrow text-cream/80">{span(r)}</p>
      <h3 className="title-md">
        <Link to={`/origins/${r.id}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-6">{r.taste}</Link>
      </h3>
      <p className="text-cream/76">{r.teaser}</p>
    </div>
  </article>
);

export function Origins() {
  const antioquia = region("antioquia");
  return (
    <section data-section="04" aria-labelledby="origins-title" className="on-dark section-y relative overflow-x-clip bg-coffee">
      <RidgeClimb />
      <div className="wrap flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-170 flex-col gap-6">
            <Eyebrow className="text-clay">№ 02 · Origins</Eyebrow>
            <h2 id="origins-title" className="title-lg">Three Colombian coffee regions, three very different cups</h2>
          </div>
          <p className="lead max-w-100 text-muted">We roast only Colombian coffee. Each region gives the bean its own character, from the volcanic soil of Nariño to the cloud forest of Huila.</p>
        </div>
        <div data-stagger className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
          <PhotoTile region={region("huila")} />
          <PhotoTile region={region("narino")} />
          <div className="grid gap-6 lg:col-span-2 lg:grid-cols-[400px_minmax(0,1fr)]">
            <article className="on-cream group relative flex min-h-75 flex-col justify-between gap-12 rounded-card p-6 lg:h-85 lg:p-8">
              <p className="eyebrow text-clay">{span(antioquia)}</p>
              <div className="flex flex-col gap-3">
                <h3 className="title-md">
                  <Link to="/origins/antioquia" className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-6">{antioquia.taste}</Link>
                </h3>
                <p className="text-muted">{antioquia.teaser}</p>
              </div>
            </article>
            <div className="flex flex-col justify-between gap-10 rounded-card bg-roast p-5 md:p-8 lg:h-85">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                <h3 className="title-xs leading-[1.2]!">When each region harvests</h3>
                <HarvestLegend />
              </div>
              <HarvestCalendar />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
