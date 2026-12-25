import { ButtonLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export const Hero = () => (
  <section data-section="01" aria-labelledby="hero-title" className="on-dark overflow-hidden bg-ink pt-34 pb-16 md:pt-40 lg:pt-43">
    <div className="wrap flex flex-col gap-14 lg:gap-22">
      <div className="mx-auto flex max-w-280 flex-col items-center gap-6 text-center lg:gap-7">
        <Eyebrow className="text-clay max-sm:leading-[1.6]">
          <span>
            Single origin coffee roasters <span className="max-sm:hidden">· </span>
            <br className="sm:hidden" />
            Medellín, Colombia
          </span>
        </Eyebrow>
        <h1 id="hero-title" className="title-hero">
          <span className="rise block">Colombian coffee, roasted</span>{" "}
          <em className="wonk rise block text-clay" style={delay(0.12)}>where it grows</em>
        </h1>
        <p className="lead rise max-w-160 text-muted" style={delay(0.24)}>Specialty coffee beans from 41 family farms in Huila, Nariño and Antioquia. Roasted in small batches in Medellín and shipped fresh every Thursday.</p>
        <div className="rise flex flex-wrap justify-center gap-4 pt-3 max-sm:w-full max-sm:flex-col" style={delay(0.34)}>
          <ButtonLink to="/coffees" arrow>Shop fresh roasted coffee</ButtonLink>
          <ButtonLink to="/producers" look="outline" arrow>Meet our producers</ButtonLink>
        </div>
      </div>
      <div className="grid grid-cols-2 items-end gap-3 md:grid-cols-[332fr_488fr_332fr] md:gap-6">
        <Photo name="hands" alt="Weathered hands holding ripe red coffee cherries" drift={0.6} priority className="h-[56vw] md:h-[31vw] lg:h-110" />
        <div className="relative max-md:order-first max-md:col-span-2">
          <Photo name="valley" alt="Coffee trees on an Andean slope at sunrise, with mist in the valley" drift={0.3} priority position="object-[50%_35%]" className="h-120 md:h-[44vw] lg:h-150" />
          <div aria-hidden="true" className="mist fx-only pointer-events-none absolute inset-0 overflow-hidden rounded-card">
            <span />
            <span />
            <span />
          </div>
          <div data-parallax="1.2" className="on-cream absolute bottom-4 left-4 flex w-75 max-w-[calc(100%-32px)] flex-col gap-1.5 rounded-card px-5 pt-4.5 pb-5 lg:bottom-6 lg:left-6">
            <p className="eyebrow text-clay">Now roasting</p>
            <p className="font-display text-[20px] leading-[1.2]">Finca La Esperanza, Pitalito, Huila</p>
            <p className="text-[14px] leading-[1.4] text-muted">Harvest November 2026 · Washed Caturra</p>
          </div>
        </div>
        <Photo name="roaster" alt="Freshly roasted beans falling from the roaster into the cooling tray" drift={0.8} priority className="h-[56vw] md:h-[31vw] lg:h-110" />
      </div>
    </div>
  </section>
);
