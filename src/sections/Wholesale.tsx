import { Eyebrow } from "../components/Eyebrow";
import { Check } from "../components/icons";
import { WholesaleForm } from "../components/WholesaleForm";

const benefits = ["Roast profiles built with your baristas", "Weekly delivery in Medellín, Bogotá and Cali", "Free barista training for every new partner"];

export const Wholesale = () => (
  <section data-section="08" aria-labelledby="wholesale-title" className="on-dark section-y bg-ink">
    <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,544px)] lg:gap-16 desk:gap-24">
      <div className="flex max-w-140 flex-col gap-7">
        <Eyebrow className="text-clay">№ 06 · Wholesale</Eyebrow>
        <h2 id="wholesale-title" className="title-lg">Wholesale Colombian coffee for cafés and offices</h2>
        <p className="lead text-muted">We roast for 64 cafés, restaurants and offices across Colombia. Tell us what you serve and we will send samples within a week.</p>
        <ul data-stagger className="flex flex-col gap-4 pt-2">
          {benefits.map((b) => (
            <li key={b} className="flex items-center gap-3.5 font-medium">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-clay/16 text-clay"><Check className="size-4" /></span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <WholesaleForm />
    </div>
  </section>
);
