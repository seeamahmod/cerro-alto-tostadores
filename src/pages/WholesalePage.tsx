import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";
import { WholesaleForm } from "../components/WholesaleForm";

const steps = [
  { title: "You tell us what you serve", text: "Machine, water, menu, and what your regulars complain about. Ten minutes on the phone is enough." },
  { title: "Samples within a week", text: "Three coffees, chosen for your machine. You taste them with your team, not with our sales pitch." },
  { title: "We come to your bar", text: "Half a day to set recipes and train everyone who pours. It is free, and we repeat it when people change." },
  { title: "Coffee every week", text: "Roasted on Monday or Tuesday, at your door on a fixed day. Change the amount until Wednesday noon." },
];

const kinds = [
  { name: "Cafés", coffee: "El Mirador", why: "A house espresso that holds up in milk, and a guest coffee on the second grinder." },
  { name: "Restaurants", coffee: "El Roble", why: "One easy coffee, one good decaf, and a recipe a waiter can follow on a full Saturday." },
  { name: "Offices", coffee: "El Roble or Vereda Norte", why: "Big pots, no training, and nobody has to be the person who orders coffee." },
];

export default function WholesalePage() {
  return (
    <>
      <section className="on-dark bg-ink">
        <div className="grid lg:min-h-200 lg:grid-cols-2">
          <div className="flex flex-col justify-end gap-7 px-5 pt-32 pb-14 md:px-8 lg:px-10 lg:pb-20 desk:pl-[max(23px,calc((100vw-1320px)/2))]">
            <Eyebrow>Wholesale</Eyebrow>
            <h1 className="title-xl">Coffee for the people who serve it</h1>
            <p className="lead max-w-130 text-muted">We roast for 64 cafés, restaurants and offices in Colombia. No machine contracts, no minimum term, and one person who knows your bar.</p>
          </div>
          <Photo name="barista" alt="Barista in an apron pulling a shot in warm morning light" priority className="aspect-4/3 rounded-none lg:aspect-auto" position="object-[60%_50%]" />
        </div>
      </section>
      <section aria-labelledby="steps-title" className="on-dark section-y bg-coffee">
        <div className="wrap flex flex-col gap-12 lg:gap-20">
          <h2 id="steps-title" className="title-lg max-w-180">How it starts, from first call to first delivery</h2>
          <ol className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-4 border-t border-line pt-6">
                <span className="font-display text-[44px] leading-none font-light text-accent">{i + 1}</span>
                <h3 className="title-xs">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="kinds-title" className="on-cream section-y">
        <div className="wrap grid gap-x-24 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <h2 id="kinds-title" className="title-lg">What we would pour you first</h2>
          <ul className="border-t border-line">
            {kinds.map((k) => (
              <li key={k.name} className="grid gap-x-10 gap-y-3 border-b border-line py-7 md:grid-cols-[200px_minmax(0,1fr)]">
                <h3 className="title-md">{k.name}</h3>
                <div className="flex flex-col gap-1.5"><p className="font-semibold">{k.coffee}</p><p className="text-muted">{k.why}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="price-list" aria-labelledby="list-title" className="on-dark section-y bg-ink">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-24">
          <div className="flex flex-col gap-6">
            <h2 id="list-title" className="title-lg">Ask for prices</h2>
            <p className="lead max-w-120 text-muted">Wholesale prices depend on weight and coffee, not on how well you negotiate. Everyone with the same volume pays the same.</p>
          </div>
          <WholesaleForm />
        </div>
      </section>
    </>
  );
}
