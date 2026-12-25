import { TextLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";

const stats = [
  { value: "41", text: "partner farms across Huila, Nariño and Antioquia" },
  { value: "1,850 m", text: "average altitude of the farms we buy from" },
  { value: "2.3x", text: "the Fair Trade minimum price we pay per pound" },
  { value: "11 days", text: "from roasting day to your door, on average" },
];

export const About = () => (
  <section data-section="03" aria-labelledby="about-title" className="on-dark section-y bg-ink">
    <div className="wrap flex flex-col gap-16 lg:gap-24">
      <div className="grid gap-x-6 gap-y-7 lg:grid-cols-[minmax(0,1fr)_800px] desk:grid-cols-[minmax(0,1fr)_880px]">
        <Eyebrow className="self-start text-clay">№ 01 · Who we are</Eyebrow>
        <div className="flex max-w-200 flex-col items-start gap-8">
          <h2 id="about-title" className="font-display text-[clamp(1.75rem,1.2rem+2.1vw,2.75rem)] leading-[1.3] font-light tracking-[-0.01em]">
            We are a family of growers and roasters from the Antioquia mountains. <span className="text-cream/48">We buy straight from 41 small farms, pay well above the market price, and roast every lot in Medellín within weeks of harvest.</span>
          </h2>
          <TextLink to="/sourcing-report">Read our 2026 sourcing report</TextLink>
        </div>
      </div>
      <ul data-stagger className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.value} className="flex flex-col gap-4 border-t border-cream/20 pt-7">
            <p className="font-display text-[clamp(2.5rem,1.6rem+3.4vw,4rem)] leading-none font-light tracking-[-0.02em]">{s.value}</p>
            <p className="text-[14px] leading-[1.5] text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
