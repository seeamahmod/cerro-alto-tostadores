import { BagPhoto } from "../components/BagPhoto";
import { Button, ButtonLink } from "../components/Button";
import { CoffeeRow } from "../components/CoffeeRow";
import { Eyebrow } from "../components/Eyebrow";
import { byAltitude, families, roasts, type Coffee } from "../data/coffees";
import { regions } from "../data/regions";
import { metres } from "../lib/money";
import { oneOf, useQuery } from "../lib/useQuery";

const filters = [
  { key: "region", label: "Region", options: regions.map((r) => r.id as string), name: (id: string) => regions.find((r) => r.id === id)!.name, test: (c: Coffee, v: string) => c.region === v },
  { key: "roast", label: "Roast", options: roasts as readonly string[], name: (v: string) => v, test: (c: Coffee, v: string) => c.roast === v },
  { key: "note", label: "Taste", options: families as readonly string[], name: (v: string) => v, test: (c: Coffee, v: string) => (c.families as string[]).includes(v) },
];

export default function Coffees() {
  const { query, set } = useQuery();
  const chosen = filters.map((f) => ({ ...f, value: oneOf(query.get(f.key), f.options, "") }));
  const shown = byAltitude.filter((c) => chosen.every((f) => !f.value || f.test(c, f.value)));
  const clear = () => set({ region: null, roast: null, note: null });

  return (
    <>
      <section className="on-dark head-y bg-ink pb-12 lg:pb-16">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-6">
            <Eyebrow>All coffees</Eyebrow>
            <h1 className="title-xl max-w-250">Nine Colombian coffees, from the top of the mountain down</h1>
            <p className="lead max-w-150 text-muted">The list starts at our highest farm and walks downhill. Up there coffees are light and floral. The lower you go, the rounder and more chocolatey they get.</p>
          </div>
          <div className="flex flex-col gap-5 border-t border-line pt-8 lg:flex-row lg:flex-wrap lg:gap-x-14">
            {chosen.map((f) => (
              <div key={f.key} role="group" aria-label={f.label} className="flex flex-col gap-3">
                <p className="text-[14px] leading-none font-medium text-muted">{f.label}</p>
                <div className="flex flex-wrap gap-2">
                  {f.options.map((o) => (
                    <button key={o} type="button" aria-pressed={f.value === o} onClick={() => set({ [f.key]: f.value === o ? null : o })} className={`min-h-11 rounded-full border px-4.5 text-[15px] leading-none font-medium transition-colors ${f.value === o ? "border-cream bg-cream text-ink" : "border-fg/24 hover:border-fg"}`}>
                      {f.name(o)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="list-title" className="on-cream py-12 lg:py-20">
        <div className="wrap">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-4 pb-6">
            <h2 id="list-title" aria-live="polite" className="title-xs">{shown.length === 9 ? "All nine, highest first" : shown.length === 1 ? "One coffee fits" : `${shown.length} coffees fit`}</h2>
            {chosen.some((f) => f.value) && <button type="button" onClick={clear} className="min-h-11 font-semibold text-accent underline underline-offset-4 hover:text-fg">Clear filters</button>}
          </div>
          {shown.length ? (
            <ol className="border-t border-line lg:border-l lg:border-l-fg/16">
              {shown.map((c) => (
                <li key={c.slug} className="relative border-b border-line lg:pl-10">
                  <span aria-hidden="true" className="absolute top-1/2 -left-1.25 hidden size-2.25 -translate-y-1/2 rounded-full bg-clay ring-4 ring-cream lg:block" />
                  <CoffeeRow coffee={c} lead={<p className="text-[14px] leading-none font-semibold text-accent">{metres(c.altitude)}</p>} photo={<BagPhoto coffee={c} detail={false} />} />
                </li>
              ))}
            </ol>
          ) : (
            <div className="flex flex-col items-start gap-5 border-t border-line pt-12 pb-8">
              <h3 className="title-md">No coffee is all of that at once</h3>
              <p className="max-w-130 text-muted">With nine coffees on the shelf some combinations do not exist. Our dark roast, for example, only comes from Antioquia. Take away one filter and look again.</p>
              <Button onClick={clear}>Show all nine</Button>
            </div>
          )}
        </div>
      </section>
      <section className="on-dark bg-coffee py-14 lg:py-20">
        <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="title-md max-w-160">Five questions about breakfast will tell us which one to send you.</h2>
          <ButtonLink to="/taste-quiz" arrow className="self-start">Take the 60 second quiz</ButtonLink>
        </div>
      </section>
    </>
  );
}
