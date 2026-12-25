import { Link } from "react-router-dom";
import { ButtonLink, TextLink } from "../components/Button";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Img";
import { farmers, producer } from "../data/producers";
import { regions } from "../data/regions";
import { metres } from "../lib/money";

/** Portraits hang at different heights, like houses on a slope. */
const slope = ["lg:mt-0", "lg:mt-32", "lg:mt-16"];

export default function ProducersPage() {
  const valentina = producer("valentina-munoz")!;
  return (
    <>
      <PageHead label="Producers" title="41 farms, and we know the dogs by name">
        <p>We buy from families, not from a price list. Here are nine of them. The other 32 are just as stubborn about picking ripe.</p>
      </PageHead>
      <section aria-label="Nine farmers" className="on-dark bg-ink pb-20 lg:pb-36">
        <ul className="wrap grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
          {farmers.map((p, i) => (
            <li key={p.slug} className={`group relative flex flex-col gap-5 ${slope[i % 3]}`}>
              <Photo name={p.image} alt={p.alt} className="aspect-4/5" position="object-top" priority={i < 3} />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="title-sm"><Link to={`/producers/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-clay-soft">{p.name}</Link></h2>
                  <p className="mt-1.5 text-[14px] text-muted">{p.farm}, {p.place}</p>
                </div>
                <p className="pt-2 text-[14px] font-medium whitespace-nowrap text-accent">{metres(p.altitude!)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="where-title" className="on-cream section-y">
        <div className="wrap grid gap-x-24 gap-y-12 lg:grid-cols-2">
          <div className="flex max-w-140 flex-col items-start gap-6">
            <h2 id="where-title" className="title-lg">Who the 41 are</h2>
            <p className="lead text-muted">Most farm fewer than five hectares. Nearly all pick with family and the same neighbours every season. What they share is that they can tell us, without looking it up, on which day a lot was picked.</p>
            <TextLink to="/sourcing-report">See what we paid them in 2026</TextLink>
          </div>
          <ul className="border-t border-line">
            {regions.map((r) => (
              <li key={r.id} className="border-b border-line">
                <Link to={`/origins/${r.id}`} className="group flex items-baseline justify-between gap-6 py-6">
                  <span>
                    <span className="title-md block transition-colors group-hover:text-accent">{r.name}</span>
                    <span className="mt-1 block text-muted">Around {r.towns}</span>
                  </span>
                  <span className="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-light">{r.farms}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="valentina-title" className="on-dark section-y bg-coffee">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[480px_minmax(0,1fr)] lg:gap-24">
          <Photo name={valentina.image} alt={valentina.alt} className="aspect-4/5" />
          <div className="flex flex-col items-start gap-7">
            <h2 id="valentina-title" className="title-lg max-w-160">“{valentina.quote}”</h2>
            <p className="lead text-muted">{valentina.name}, head of sourcing. She visits every farm twice a year.</p>
            <ButtonLink to={`/producers/${valentina.slug}`} look="outline" arrow>How Valentina works</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
