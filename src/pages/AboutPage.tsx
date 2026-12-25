import { ButtonLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";

const years = [
  { year: "2014", title: "A small roaster in a garage", text: "Two cousins from the Antioquia mountains buy a second hand machine that takes one kilo at a time. The neighbours are patient." },
  { year: "2015", title: "The first farm", text: "We drive to Pitalito and buy four sacks from Marleny Ortiz. It is more coffee than we have customers." },
  { year: "2018", title: "Laureles", text: "The bar opens on Carrera 76 with the roaster in the middle, because we could not agree on where to hide it." },
  { year: "2022", title: "The first report", text: "We print what we paid every farm and put it on the counter. Some people read it. All the farmers do." },
  { year: "2026", title: "41 farms, 9 coffees", text: "More farms than ever, and still one shelf. When something new comes in, something else has to leave." },
];

export default function AboutPage() {
  return (
    <>
      <section className="on-dark head-y bg-ink pb-16 lg:pb-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-24">
          <div className="flex flex-col gap-7">
            <Eyebrow>Our story</Eyebrow>
            <h1 className="title-xl">The best coffee used to leave the country. We kept some.</h1>
            <p className="lead max-w-140 text-muted">For a long time the good lots were exported and the rest was drunk at home. We started Cerro Alto so that a person in Medellín could taste what a farmer two valleys away was proud of.</p>
          </div>
          <Photo name="roaster" alt="Roasted beans pouring into the cooling tray" priority still className="aspect-4/5" />
        </div>
      </section>
      <section aria-labelledby="years-title" className="on-cream section-y">
        <div className="wrap flex flex-col gap-12 lg:gap-16">
          <h2 id="years-title" className="title-lg max-w-160">Twelve years, uphill</h2>
          <ol className="flex flex-col">
            {years.map((y) => (
              <li key={y.year} className="grid items-baseline gap-x-12 gap-y-2 border-t border-line py-7 md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)_minmax(0,1.2fr)]">
                <span className="font-display text-[clamp(2.75rem,2rem+2.6vw,4.5rem)] leading-none font-light text-accent">{y.year}</span>
                <h3 className="title-sm max-md:mt-2 md:max-lg:col-start-2">{y.title}</h3>
                <p className="text-muted md:max-lg:col-start-2">{y.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="rule-title" className="on-dark section-y bg-coffee">
        <div className="wrap grid gap-x-24 gap-y-8 lg:grid-cols-2">
          <h2 id="rule-title" className="title-lg">One rule: the farmer tastes it too</h2>
          <div className="flex flex-col items-start gap-7">
            <p className="lead text-muted">Every producer gets a bag of their own coffee, roasted the way we sell it. If they do not recognise it, we have done something wrong. It happened twice, and both times they were right.</p>
            <ButtonLink to="/producers" arrow>Meet the producers</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
