import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BackLink } from "../components/BackLink";
import { BagPhoto } from "../components/BagPhoto";
import { Button, TextLink } from "../components/Button";
import { Chips } from "../components/Chips";
import { Eyebrow } from "../components/Eyebrow";
import { Choice } from "../components/fields";
import { Photo } from "../components/Img";
import { RidgeMark } from "../components/Ridge";
import { Stepper } from "../components/Stepper";
import { byAltitude, coffee, grinds, sizePrice, sizes, type Coffee, type Grind, type Size } from "../data/coffees";
import { producer } from "../data/producers";
import { region } from "../data/regions";
import { distanceAt } from "../lib/altitude";
import { addToBag, MAX_QTY } from "../lib/bag";
import { code } from "../lib/catalogue";
import { cop, metres } from "../lib/money";
import NotFound from "./NotFound";

const Buy = ({ coffee: c }: { coffee: Coffee }) => {
  const [grind, setGrind] = useState<Grind>("whole");
  const [size, setSize] = useState<Size>("one");
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-col gap-7 rounded-card bg-coffee p-5 md:p-8">
      <Choice legend="Grind" name="grind" options={grinds} value={grind} onChange={setGrind} columns="grid-cols-2 sm:grid-cols-3" />
      <Choice legend="Size" name="size" options={sizes} value={size} onChange={setSize} />
      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
        <p aria-live="polite" className="font-display text-[32px] leading-none">{cop(sizePrice(c.price, size) * qty)}</p>
        <Stepper label="Quantity" value={qty} max={MAX_QTY} onChange={setQty} />
      </div>
      <Button onClick={() => addToBag(code.coffee(c.slug, grind, size), qty)}>Add to bag</Button>
      <p className="-mt-2 text-[14px] leading-[1.5] text-muted">Roasted Monday or Tuesday, shipped Thursday. Free delivery in Colombia from COP 120,000.</p>
    </div>
  );
};

const Profile = ({ label, value }: { label: string; value: number }) => (
  <div className="flex items-center justify-between gap-6 border-b border-line py-4">
    <dt className="font-medium">{label}</dt>
    <dd className="flex gap-1.5">
      <span className="sr-only">{value} out of 5</span>
      {[1, 2, 3, 4, 5].map((n) => <span key={n} aria-hidden="true" className={`h-2 w-7 rounded-[2px] ${n <= value ? "bg-clay" : "bg-fg/12"}`} />)}
    </dd>
  </div>
);

const Neighbour = ({ coffee: c, up }: { coffee: Coffee; up?: boolean }) => (
  <Link to={`/coffees/${c.slug}`} className="group grid grid-cols-[96px_minmax(0,1fr)] items-center gap-5 md:grid-cols-[140px_minmax(0,1fr)] md:gap-7">
    <BagPhoto coffee={c} detail={false} />
    <span className="flex flex-col gap-2">
      <span className="text-[14px] leading-none font-medium text-muted">{up ? "Next one up" : "Next one down"} · {metres(c.altitude)}</span>
      <span className="title-md transition-colors group-hover:text-clay-soft">{c.name}</span>
      <span className="text-[14px] text-muted">{c.notes.join(", ")}</span>
    </span>
  </Link>
);

const End = ({ children }: { children: string }) => <p className="title-md max-w-120 self-center text-muted">{children}</p>;

export default function CoffeeDetail() {
  const c = coffee(useParams().slug ?? "");
  if (!c) return <NotFound />;
  const place = region(c.region);
  const farmer = producer(c.producer)!;
  const at = byAltitude.indexOf(c);
  const facts = [
    ["Farm", farmer.farm],
    ["Town", farmer.place],
    ["Process", c.decaf ? "Washed, then sugarcane decaf" : c.process],
    ["Variety", c.variety],
    ["Picked", c.harvest],
    ["Roast", c.roast],
  ];
  const recipe = [["Coffee", c.recipe.dose], ["Water", c.recipe.water], ["Heat", c.recipe.temperature], ["Time", c.recipe.time]];

  return (
    <>
      <section className="on-dark bg-ink pt-28 pb-16 lg:pt-36 lg:pb-28">
        <div className="wrap flex flex-col gap-4 lg:gap-6">
          <BackLink to="/coffees">All coffees</BackLink>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16 desk:gap-24">
            <BagPhoto coffee={c} priority className="lg:sticky lg:top-28" />
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-5">
                <p className="eyebrow text-accent">{place.name} · {metres(c.altitude)}</p>
                <h1 className="title-xl">{c.name}</h1>
                <p className="lead text-muted">{c.summary}</p>
              </div>
              <Chips items={c.notes} />
              <Buy key={c.slug} coffee={c} />
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="farm-title" className="on-dark section-y bg-coffee">
        <div className="wrap grid gap-x-24 gap-y-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <h2 id="farm-title" className="title-lg">How it grew</h2>
            <p className="lead max-w-140 text-muted">{c.story}</p>
            <RidgeMark distance={distanceAt(c.altitude)} label={metres(c.altitude)} className="mt-6 h-28" />
          </div>
          <dl className="border-t border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-line py-4.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="recipe-title" className="on-cream section-y">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <div className="flex max-w-180 flex-col gap-6">
            <Eyebrow>Our recipe · {c.recipe.method}</Eyebrow>
            <h2 id="recipe-title" className="title-lg">How we make it at the bar</h2>
          </div>
          <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {recipe.map(([label, value], i) => (
              <div key={label} className={`flex flex-col justify-between gap-6 border-line py-6 lg:py-8 ${i % 2 ? "border-l pl-5" : ""} ${i > 1 ? "max-lg:border-t" : ""} ${i ? "lg:border-l lg:pl-8" : ""}`}>
                <dt className="text-[14px] leading-none font-medium text-muted">{label}</dt>
                <dd className={`font-display leading-[1.1] font-light tracking-[-0.02em] ${value.length > 9 ? "text-[24px] lg:text-[32px]" : "text-[36px] lg:text-[52px]"}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-x-24 gap-y-10 lg:grid-cols-2">
            <p className="font-display text-[24px] leading-[1.4] font-light italic lg:text-[28px]">{c.recipe.tip}</p>
            <dl className="border-t border-line">
              <Profile label="Sweetness" value={c.cup.sweetness} />
              <Profile label="Acidity" value={c.cup.acidity} />
              <Profile label="Body" value={c.cup.body} />
            </dl>
          </div>
        </div>
      </section>
      <section aria-labelledby="farmer-title" className="on-dark bg-ink">
        <div className="grid lg:grid-cols-2">
          <Photo name={farmer.image} alt={farmer.alt} className="aspect-square rounded-none lg:aspect-auto lg:min-h-160" position="object-top" />
          <div className="flex flex-col items-start justify-center gap-7 px-5 py-14 md:px-8 lg:max-w-165 lg:px-20">
            <h2 id="farmer-title" className="eyebrow text-accent">Grown by {farmer.name}</h2>
            <blockquote className="font-display text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] leading-[1.25] font-light">“{farmer.quote}”</blockquote>
            <TextLink to={`/producers/${farmer.slug}`}>Visit {farmer.farm}</TextLink>
          </div>
        </div>
      </section>
      <section aria-label="Neighbours on the mountain" className="on-dark bg-coffee py-14 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          {at > 0 ? <Neighbour coffee={byAltitude[at - 1]} up /> : <End>Nothing grows higher on our shelf. From here it is all downhill.</End>}
          {at < byAltitude.length - 1 ? <Neighbour coffee={byAltitude[at + 1]} /> : <End>This is our lowest farm. Every other coffee is a climb.</End>}
        </div>
      </section>
    </>
  );
}
