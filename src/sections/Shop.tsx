import { Link } from "react-router-dom";
import { ButtonLink } from "../components/Button";
import { CoffeeRow } from "../components/CoffeeRow";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";
import { coffees } from "../data/coffees";

export const Shop = () => (
  <section data-section="06" aria-labelledby="shop-title" className="on-cream section-y">
    <div className="wrap flex flex-col gap-10 lg:gap-14">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="flex max-w-180 flex-col gap-6">
          <Eyebrow className="text-clay">№ 04 · This month’s coffees</Eyebrow>
          <h2 id="shop-title" className="title-lg">Fresh roasted Colombian coffee beans, ready to brew</h2>
        </div>
        <p className="max-w-90 text-muted">Every bag is 340 g, whole bean or ground to order. Free delivery in Colombia over COP 120,000, and we ship to 28 countries.</p>
      </div>
      <ul data-stagger className="border-t border-line">
        {coffees.slice(0, 3).map((c, i) => (
          <li key={c.slug} className="relative border-b border-line desk:pl-12">
            <span aria-hidden="true" className="absolute top-1/2 left-0 hidden -translate-y-1/2 text-[14px] leading-none font-medium text-muted desk:block">0{i + 1}</span>
            <CoffeeRow coffee={c} lead={null} photo={<Photo still name={c.photo!.name} alt={c.photo!.alt} className="aspect-square" />} />
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <p>
          <Link to="/taste-quiz" className="text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-current">Not sure which one? Take our 60 second taste quiz.</Link>
        </p>
        <ButtonLink to="/coffees" arrow className="max-sm:w-full">Shop all 9 Colombian coffees</ButtonLink>
      </div>
    </div>
  </section>
);
