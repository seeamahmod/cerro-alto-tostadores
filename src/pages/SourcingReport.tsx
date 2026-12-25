import type { ReactNode } from "react";
import { ButtonLink, TextLink } from "../components/Button";
import { Photo } from "../components/Img";
import { bagSplit, priceByRegion, prices, promises } from "../data/report";
import { cop } from "../lib/money";

const chapters = [
  { id: "price", label: "The price" },
  { id: "regions", label: "By region" },
  { id: "bag", label: "One bag" },
  { id: "promises", label: "Promises" },
];

const Chapter = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-28 flex-col gap-7 border-t border-line pt-8 lg:pt-10">
    <h2 id={`${id}-title`} className="title-lg">{title}</h2>
    {children}
  </section>
);

const highest = Math.max(...prices.map((p) => p.value));
const bagTotal = bagSplit.reduce((t, s) => t + s.amount, 0);

export default function SourcingReport() {
  return (
    <>
      <section className="on-dark head-y bg-ink pb-14 lg:pb-20">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col gap-7">
            <h1 className="title-xl">Sourcing report 2026</h1>
            <p className="lead max-w-140 text-muted">What we paid, to whom, and what we got wrong. It takes four minutes to read, and it is the most useful page on this website.</p>
          </div>
          <Photo name="sack-hands" alt="Hands lifting coffee beans out of a wooden barrel" priority drift={0.8} className="aspect-16/9" />
        </div>
      </section>
      <div className="on-cream py-14 lg:py-24">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-24">
          <nav aria-label="Chapters" className="lg:sticky lg:top-28">
            <ul className="flex flex-wrap gap-x-6 lg:flex-col">
              {chapters.map((c) => <li key={c.id}><a href={`#${c.id}`} className="flex min-h-11 items-center font-medium text-muted hover:text-accent">{c.label}</a></li>)}
            </ul>
          </nav>
          <div className="flex max-w-220 flex-col gap-16 lg:gap-24">
            <Chapter id="price" title="We paid 2.3 times the Fair Trade minimum">
              <p className="lead max-w-160 text-muted">Prices are for one pound of green coffee, in US dollars, because that is how coffee is traded everywhere. The average hides good and bad lots, so the range is in the next chapter.</p>
              <ul className="flex flex-col gap-6">
                {prices.map((p) => (
                  <li key={p.label} className="flex flex-col gap-2">
                    <p className="flex justify-between gap-6"><span>{p.label}</span><span className="font-semibold whitespace-nowrap">USD {p.value.toFixed(2)}</span></p>
                    <span aria-hidden="true" className={`block h-9 rounded-[2px] ${p.ours ? "bg-clay" : "bg-ink/16"}`} style={{ width: `${(p.value / highest) * 100}%` }} />
                  </li>
                ))}
              </ul>
              <p className="max-w-160 text-muted">The minimum shown is Fairtrade International’s floor price for washed Arabica. It rose from USD 1.80 to USD 2.00 on 1 December 2026, after our last contract of the year, so 2.3 is measured against 1.80. A floor is not a market price: coffee has traded above it for some time. We compare with it because it is public and easy to check.</p>
            </Chapter>
            <Chapter id="regions" title="Nariño costs more, and should">
              <p className="lead max-w-160 text-muted">High farms carry less fruit per tree and the road is long. If we paid the same everywhere, nobody would pick at 2,200 m.</p>
              <table className="w-full text-left">
                  <thead className="text-[14px] text-muted">
                    <tr className="border-b border-line">
                      {["Region", "Farms", "Sacks of 70 kg", "Average", "Best lot"].map((h, i) => <th key={h} scope="col" className={`py-3 font-medium ${i ? "text-right" : ""} ${i === 1 || i === 2 ? "max-sm:hidden" : ""}`}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {priceByRegion.map((r) => (
                      <tr key={r.region} className="border-b border-line">
                        <th scope="row" className="title-xs py-5 font-normal">{r.region}</th>
                        <td className="text-right max-sm:hidden">{r.farms}</td>
                        <td className="text-right max-sm:hidden">{r.sacks}</td>
                        <td className="text-right font-semibold">USD {r.price}</td>
                        <td className="text-right">USD {r.top}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </Chapter>
            <Chapter id="bag" title="Where COP 62,000 goes">
              <p className="lead max-w-160 text-muted">One bag of La Esperanza, 340 g, taken apart. Green coffee loses weight in the roaster, so we buy about 400 g to sell you 340.</p>
              <div aria-hidden="true" className="flex h-16 gap-0.5">
                {bagSplit.map((s, i) => <span key={s.label} className={i === 0 ? "bg-clay" : "bg-ink"} style={{ width: `${(s.amount / bagTotal) * 100}%`, opacity: i === 0 ? 1 : 0.82 - i * 0.16 }} />)}
              </div>
              <dl>
                {bagSplit.map((s) => (
                  <div key={s.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-b border-line py-4 md:grid-cols-[220px_minmax(0,1fr)_auto]">
                    <dt className="font-semibold">{s.label}</dt>
                    <dd className="text-muted max-md:col-span-full max-md:row-start-2">{s.text}</dd>
                    <dd className="text-right font-medium">{cop(s.amount)}</dd>
                  </div>
                ))}
              </dl>
            </Chapter>
            <Chapter id="promises" title="What we said, and what we did">
              <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
                {promises.map((p) => (
                  <div key={p.title} className="flex flex-col gap-4">
                    <h3 className="title-sm">{p.title}</h3>
                    <ul className="flex flex-col gap-3">{p.items.map((i) => <li key={i} className="border-t border-line pt-3 text-muted">{i}</li>)}</ul>
                  </div>
                ))}
              </div>
              <TextLink to="/contact" className="self-start">Ask us about a number</TextLink>
            </Chapter>
          </div>
        </div>
      </div>
      <section className="on-dark bg-coffee py-14 lg:py-20">
        <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="title-md max-w-160">The people behind the averages have names, dogs and opinions.</h2>
          <ButtonLink to="/producers" arrow className="self-start">Meet the producers</ButtonLink>
        </div>
      </section>
    </>
  );
}
