import { CuppingForm } from "../components/CuppingForm";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";

const hour = [
  { time: "10:00", title: "Smell", text: "Five bowls of ground coffee, no names. You write down anything, including nonsense." },
  { time: "10:10", title: "Break", text: "Hot water, four minutes, then a spoon through the crust. Everybody leans in at once." },
  { time: "10:25", title: "Slurp", text: "Round and round the table while the cups cool. Loud is correct." },
  { time: "10:45", title: "Reveal", text: "We turn the cards over. Someone always loved the coffee they were sure they would hate." },
];

const hours = [["Monday to Saturday", "7:00 to 19:00"], ["Sunday", "8:00 to 14:00"], ["Roasting, open to watch", "Monday and Tuesday mornings"]];

export default function VisitPage() {
  return (
    <>
      <section className="on-dark relative flex min-h-150 items-end overflow-hidden pt-40 pb-14 lg:min-h-[86svh] lg:pb-20">
        <Photo name="tasting-bar" alt="Brass roaster, long wooden bar and windows over the hills of Medellín" priority className="absolute! inset-0 rounded-none" position="max-lg:object-[30%_50%]" />
        <div className="absolute inset-0 bg-linear-to-b from-ink/50 via-ink/10 via-40% to-ink" />
        <div className="wrap relative flex flex-col gap-6">
          <Eyebrow className="text-cream">Visit us</Eyebrow>
          <h1 className="title-xl max-w-220">A tasting bar with a roaster in the middle of it</h1>
        </div>
      </section>
      <section id="book" aria-labelledby="book-title" className="on-dark scroll-mt-10 bg-ink py-14 lg:py-24">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-16 desk:gap-24">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h2 id="book-title" className="title-lg">Saturday cupping</h2>
              <p className="lead max-w-120 text-muted">Five new lots, twelve seats, one hour. It is free, nobody will test you, and you can keep the spoon if you really want to.</p>
            </div>
            <ol className="flex flex-col">
              {hour.map((h) => (
                <li key={h.time} className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-4 border-t border-line py-5">
                  <span className="pt-1 text-[14px] text-accent">{h.time}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="title-xs">{h.title}</h3>
                    <p className="text-muted">{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-card bg-coffee p-5 md:p-10 lg:sticky lg:top-28">
            <CuppingForm />
          </div>
        </div>
      </section>
      <section id="directions" aria-labelledby="directions-title" className="on-cream scroll-mt-10 section-y">
        <div className="wrap grid gap-x-24 gap-y-12 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <h2 id="directions-title" className="title-lg">Carrera 76 #33A-18, Laureles</h2>
            <p className="lead max-w-130 text-muted">A quiet street with trees, on the western side of Medellín. Look for the green door and follow the smell on roasting days.</p>
            <dl className="border-t border-line">
              {hours.map(([d, h]) => (
                <div key={d} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line py-4"><dt className="text-muted">{d}</dt><dd className="font-medium">{h}</dd></div>
              ))}
            </dl>
          </div>
          <ul className="flex flex-col gap-8 lg:pt-3">
            <li className="flex flex-col gap-2"><h3 className="title-sm">By metro</h3><p className="text-muted">Take Line B to Estadio, the closest big stop for Laureles. From there it is a short taxi or bus ride, or a longer walk under the trees.</p></li>
            <li className="flex flex-col gap-2"><h3 className="title-sm">By taxi or app</h3><p className="text-muted">Give the full address, Carrera 76 number 33A-18. In Medellín the numbers do the work: near Calle 33A, eighteen metres from the corner.</p></li>
            <li className="flex flex-col gap-2"><h3 className="title-sm">By bike</h3><p className="text-muted">There is a rack inside the gate and a pump behind the bar. Laureles is one of the flatter parts of town, which your legs will appreciate.</p></li>
            <li className="flex flex-col gap-2"><h3 className="title-sm">Getting in</h3><p className="text-muted">One low step at the door, and a ramp we put out when you ring. The bar has a lower end for wheelchairs and children.</p></li>
          </ul>
        </div>
      </section>
    </>
  );
}
