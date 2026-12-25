import { useState } from "react";
import { BagPhoto } from "../components/BagPhoto";
import { Button } from "../components/Button";
import { DemoResult } from "../components/DemoResult";
import { Choice, TextField, type Option } from "../components/fields";
import { Photo } from "../components/Img";
import { BAG_GRAMS, coffees, grinds, roasts, type Grind, type Roast } from "../data/coffees";
import { CLUB_OFF, DELIVERY, FREE_DELIVERY } from "../data/site";
import { cop, number } from "../lib/money";
import { email, useForm } from "../lib/useForm";

type Bags = "1" | "2" | "4";

const roastText: Record<Roast, string> = { Light: "Fruit and flowers", Medium: "Caramel and cocoa", Dark: "Bittersweet, one coffee" };
const roastOptions: Option<Roast>[] = roasts.map((r) => ({ id: r, label: r, text: roastText[r] }));
const bagOptions: Option<Bags>[] = [
  { id: "1", label: "1 bag", text: "About a cup a day" },
  { id: "2", label: "2 bags", text: "Two people, most days" },
  { id: "4", label: "4 bags", text: "A thirsty household" },
];

/** What a month would cost: the average price of the coffees in that roast, less the club discount. */
function month(roast: Roast, bags: number) {
  const list = coffees.filter((c) => c.roast === roast && !c.decaf);
  const average = Math.round(list.reduce((t, c) => t + c.price, 0) / list.length / 1000) * 1000;
  const bag = Math.round((average * (1 - CLUB_OFF)) / 100) * 100;
  const goods = bag * bags;
  return { list, bag, full: average * bags, goods, delivery: goods >= FREE_DELIVERY ? 0 : DELIVERY };
}

const rules = [
  { title: "Thursday, once a month", text: "Your first bags leave this Thursday, roasted the same week. After that they come once a month." },
  { title: "A different farm each time", text: "We rotate through the coffees in your roast, so a year in the club is a tour of the mountain." },
  { title: "Pause before Wednesday", text: "Going away? Pause, skip or cancel until Wednesday noon. There is no minimum and no phone call." },
];

export default function CoffeeClub() {
  const [roast, setRoast] = useState<Roast>("Light");
  const [grind, setGrind] = useState<Grind>("whole");
  const [bags, setBags] = useState<Bags>("2");
  const f = useForm({ email: "" }, { email });
  const { list, bag, full, goods, delivery } = month(roast, Number(bags));
  const grindName = grinds.find((g) => g.id === grind)!.label;

  return (
    <>
      <section className="on-clay head-y pb-14 lg:pb-20">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-24">
          <div className="flex flex-col gap-6">
            <h1 className="title-xl max-w-200">The coffee club: a new farm every month, 15% off</h1>
            <p className="lead max-w-140 text-muted">Three choices and you are done. Pause or cancel whenever you like, we will still say hello at the bar.</p>
          </div>
          <Photo name="darkcup" alt="Black cup of coffee on a wooden table with dried orange slices" priority still className="aspect-4/3" />
        </div>
      </section>
      <section aria-labelledby="plan-title" className="on-dark bg-ink py-14 lg:py-24">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-20">
          <div className="flex flex-col gap-10">
            <h2 id="plan-title" className="title-lg">Build your plan</h2>
            <Choice legend="1. Roast" name="roast" options={roastOptions} value={roast} onChange={setRoast} columns="sm:grid-cols-3" />
            <Choice legend="2. Grind" name="grind" options={grinds} value={grind} onChange={setGrind} columns="grid-cols-2 sm:grid-cols-3" />
            <Choice legend="3. Bags a month" name="bags" options={bagOptions} value={bags} onChange={setBags} columns="sm:grid-cols-3" />
            <div className="flex flex-col gap-5 border-t border-line pt-8">
              <p className="text-[14px] leading-none font-medium text-muted">Coffees in your rotation</p>
              <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {list.map((c) => (
                  <li key={c.slug} className="flex flex-col gap-2"><BagPhoto coffee={c} detail={false} /><span className="text-[14px] leading-[1.3]">{c.name}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-card bg-coffee p-6 md:p-10 lg:sticky lg:top-28">
            {f.done ? (
              <DemoResult title="Your plan is ready" onReset={f.reset} resetLabel="Change the plan" rows={[["Roast", roast], ["Grind", grindName], ["Every month", `${bags} × ${BAG_GRAMS} g`], ["Price a month", cop(goods + delivery)], ["Email", f.values.email]]}>
                <p>With a real roastery the first bags would leave next Thursday. Here the plan stops on this page.</p>
              </DemoResult>
            ) : (
              <form ref={f.form} noValidate onSubmit={f.submit} className="flex flex-col gap-6">
                <h3 className="title-sm" aria-live="polite">{roast} roast, {grindName.toLowerCase()}, {number(Number(bags) * BAG_GRAMS)} g a month</h3>
                <dl className="flex flex-col gap-3">
                  <div className="flex justify-between gap-4"><dt className="text-muted">Average shelf price</dt><dd className="text-muted line-through">{cop(full)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-muted">Club price, {cop(bag)} a bag</dt><dd>{cop(goods)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-muted">Delivery in Colombia</dt><dd>{delivery ? cop(delivery) : "Free"}</dd></div>
                  <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5"><dt className="font-semibold">A month</dt><dd className="font-display text-[32px] leading-none">{cop(goods + delivery)}</dd></div>
                </dl>
                <TextField label="Your email address" type="email" autoComplete="email" {...f.field("email")} />
                <Button type="submit" arrow>Join the coffee club</Button>
              </form>
            )}
          </div>
        </div>
      </section>
      <section aria-label="How the club works" className="on-cream section-y">
        <ul className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-3">
          {rules.map((r) => <li key={r.title} className="flex flex-col gap-4"><h2 className="title-md">{r.title}</h2><p className="text-muted">{r.text}</p></li>)}
        </ul>
      </section>
    </>
  );
}
