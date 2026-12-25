import { AddButton } from "../components/AddButton";
import { ButtonLink } from "../components/Button";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Img";
import { gear } from "../data/gear";
import { code } from "../lib/catalogue";
import { cop } from "../lib/money";

const order = [
  { title: "First, a grinder.", text: "Fresh grounds change more than any machine." },
  { title: "Then, a scale.", text: "It turns a lucky cup into a repeatable one." },
  { title: "Then, whatever makes you happy.", text: "The dripper, the pot, the kettle. They are tools, not levels." },
];

export default function BrewingGear() {
  return (
    <>
      <PageHead label="Brewing gear" title="Six things, all of them used at the bar">
        <p>We stock what we would buy again. If something breaks at our own counter, it leaves the list.</p>
      </PageHead>
      <section aria-label="Gear" className="on-cream py-14 lg:py-24">
        <ul className="wrap flex flex-col gap-16 lg:gap-24">
          {gear.map((g, i) => (
            <li key={g.id} id={g.id} className="grid items-center gap-7 lg:grid-cols-12 lg:gap-6">
              <Photo name={g.image} alt={g.alt} className={`aspect-4/3 lg:col-span-7 ${i % 2 ? "lg:order-last lg:col-start-6" : ""}`} position={g.id === "server" ? "object-[50%_62%]" : ""} />
              <div className={`flex flex-col items-start gap-5 lg:col-span-4 ${i % 2 ? "" : "lg:col-start-9"}`}>
                <p className="text-[14px] font-medium text-muted">{g.for} · {g.spec}</p>
                <h2 className="title-lg">{g.name}</h2>
                <p className="lead text-muted">{g.text}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                  <p className="text-[18px] font-semibold">{cop(g.price)}</p>
                  <AddButton code={code.gear(g.id)} name={g.name} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="order-title" className="on-dark section-y bg-coffee">
        <div className="wrap grid gap-x-24 gap-y-10 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-7">
            <h2 id="order-title" className="title-lg max-w-130">If you buy one thing at a time</h2>
            <ButtonLink to="/journal/better-pour-over" look="outline" arrow>Read the pour over guide</ButtonLink>
          </div>
          <ol className="flex flex-col gap-8">
            {order.map((o) => <li key={o.title} className="border-t border-line pt-6"><h3 className="title-md">{o.title}</h3><p className="mt-2 text-muted">{o.text}</p></li>)}
          </ol>
        </div>
      </section>
    </>
  );
}
