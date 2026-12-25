import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BAG_GRAMS, type Coffee } from "../data/coffees";
import { region } from "../data/regions";
import { code } from "../lib/catalogue";
import { cop } from "../lib/money";
import { AddButton } from "./AddButton";
import { Chips } from "./Chips";

/** One line of the coffee list: photo, name, tasting notes, price and the button. */
export const CoffeeRow = ({ coffee: c, lead, photo }: { coffee: Coffee; lead: ReactNode; photo: ReactNode }) => (
  <article className="group/row relative grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-5 gap-y-4 py-6 md:grid-cols-[120px_minmax(0,1fr)_auto] md:gap-x-8 desk:grid-cols-[120px_260px_minmax(0,1fr)_140px_auto]">
    <Link to={`/coffees/${c.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-card max-desk:row-span-2 md:max-desk:row-span-3">
      <div className="transition-transform duration-700 ease-out-soft group-hover/row:scale-105">{photo}</div>
    </Link>
    <div className="flex min-w-0 flex-col gap-2 max-desk:self-end">
      {lead}
      <h3 className="font-display text-[26px] leading-[1.1] tracking-[-0.01em] md:text-[32px]">
        <Link to={`/coffees/${c.slug}`} className="transition-colors hover:text-accent">{c.name}</Link>
      </h3>
      <p className="text-[14px] leading-[1.4] text-muted">{region(c.region).name} · {c.process} {c.variety}{c.decaf && " · Decaf"}</p>
    </div>
    <Chips items={c.notes} className="max-md:col-span-full max-md:row-start-3 md:max-desk:col-start-2" />
    <div className="flex flex-col gap-1.5 max-md:col-start-2 max-md:self-start md:max-desk:col-start-2 md:max-desk:row-start-3">
      <p className="text-[18px] leading-[1.2] font-semibold">{cop(c.price)}</p>
      <p className="text-[14px] leading-[1.4] text-muted">{c.roast} roast · {BAG_GRAMS} g</p>
    </div>
    <AddButton code={code.coffee(c.slug)} name={c.name} className="max-md:col-span-full md:max-desk:col-start-3 md:max-desk:row-span-3 md:max-desk:row-start-1" />
  </article>
);
