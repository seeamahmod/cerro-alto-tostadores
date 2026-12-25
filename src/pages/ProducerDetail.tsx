import { Link, useParams } from "react-router-dom";
import { BackLink } from "../components/BackLink";
import { BagPhoto } from "../components/BagPhoto";
import { ButtonLink, TextLink } from "../components/Button";
import { Photo } from "../components/Img";
import { RidgeMark } from "../components/Ridge";
import { coffees } from "../data/coffees";
import { producer, producers } from "../data/producers";
import { region } from "../data/regions";
import { distanceAt } from "../lib/altitude";
import { cop, metres } from "../lib/money";
import NotFound from "./NotFound";

/** Everything before the family name: "Rosa Elvira", "Marleny". */
const firstName = (name: string) => name.split(" ").slice(0, -1).join(" ");

export default function ProducerDetail() {
  const p = producer(useParams().slug ?? "");
  if (!p) return <NotFound />;
  const lots = coffees.filter((c) => c.producer === p.slug);
  const next = producers[(producers.indexOf(p) + 1) % producers.length];

  return (
    <>
      <section className="on-dark bg-ink pt-28 pb-20 lg:pt-36 lg:pb-32">
        <div className="wrap flex flex-col gap-6">
          <BackLink to="/producers">All producers</BackLink>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-24">
            <div className="flex flex-col gap-10 lg:sticky lg:top-28">
              <Photo name={p.image} alt={p.alt} priority still className="aspect-4/5 lg:max-h-[72vh]" position="object-top" />
              {p.altitude && <RidgeMark distance={distanceAt(p.altitude)} label={metres(p.altitude)} className="mb-6 h-16" />}
            </div>
            <article className="flex flex-col gap-10">
              <header className="flex flex-col gap-5">
                <p className="eyebrow leading-[1.5]! text-accent">{p.farm} · {p.place}</p>
                <h1 className="title-xl">{p.name}</h1>
                <p className="title-md text-muted">{p.title}</p>
              </header>
              <blockquote className="border-l border-clay pl-6 font-display text-[24px] leading-[1.4] font-light italic lg:text-[30px]">“{p.quote}”</blockquote>
              <div className="flex max-w-160 flex-col gap-5 text-[18px] leading-[1.65] text-cream/84">
                {p.story.map((s) => <p key={s}>{s}</p>)}
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8">
                {[...p.facts, { label: "With us since", value: p.since }].map((f) => (
                  <div key={f.label}><dt className="text-[14px] text-muted">{f.label}</dt><dd className="mt-1 font-medium">{f.value}</dd></div>
                ))}
              </dl>
              {p.region && <TextLink to={`/origins/${p.region}`} className="self-start">About {region(p.region).name}</TextLink>}
            </article>
          </div>
        </div>
      </section>
      {lots.length > 0 ? (
        <section aria-labelledby="lots-title" className="on-cream section-y">
          <div className="wrap flex flex-col gap-10">
            <h2 id="lots-title" className="title-lg">What {firstName(p.name)} grew for you</h2>
            <ul className="grid gap-6 lg:grid-cols-2">
              {lots.map((c) => (
                <li key={c.slug} className={`group relative grid items-center gap-6 rounded-card border border-line p-4 lg:gap-8 ${lots.length === 1 ? "sm:grid-cols-[260px_minmax(0,1fr)] lg:col-span-2 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-16" : "sm:grid-cols-[200px_minmax(0,1fr)]"}`}>
                  <BagPhoto coffee={c} />
                  <div className="flex flex-col gap-3 max-sm:px-1 max-sm:pb-2">
                    <h3 className="title-sm"><Link to={`/coffees/${c.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">{c.name}</Link></h3>
                    <p className="text-muted">{c.notes.join(", ")}</p>
                    {lots.length === 1 && <p className="lead max-w-120">{c.summary}</p>}
                    <p className="font-semibold">{cop(c.price)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <section className="on-cream py-16 lg:py-24">
          <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <h2 className="title-md max-w-170">{p.poured?.text ?? "Taste five new lots with the people who chose them, any Saturday at ten."}</h2>
            <ButtonLink to={p.poured?.to ?? "/visit"} arrow className="shrink-0 self-start">{p.poured?.label ?? "Book a cupping seat"}</ButtonLink>
          </div>
        </section>
      )}
      <nav aria-label="Next producer" className="on-dark bg-coffee">
        <Link to={`/producers/${next.slug}`} className="group wrap flex items-center justify-between gap-6 py-10 lg:py-14">
          <span>
            <span className="text-[14px] text-muted">Next</span>
            <span className="title-lg mt-2 block transition-colors group-hover:text-clay-soft">{next.name}</span>
          </span>
          <Photo still name={next.image} alt="" className="size-24 shrink-0 lg:size-32" position="object-top" />
        </Link>
      </nav>
    </>
  );
}
