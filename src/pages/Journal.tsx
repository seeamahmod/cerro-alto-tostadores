import { Link } from "react-router-dom";
import { Photo } from "../components/Img";
import { articles } from "../data/journal";

export default function Journal() {
  const [first, ...rest] = articles;
  return (
    <>
      <section className="on-dark head-y bg-ink pb-16 lg:pb-28">
        <div className="wrap flex flex-col gap-10 lg:gap-14">
          <h1 className="title-xl max-w-240">Notes from the mountain and the roaster</h1>
          <article className="group relative grid items-end gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
            <Photo name={first.image} alt={first.alt} priority className="aspect-4/3 lg:aspect-3/2" position="object-[50%_60%]" />
            <div className="flex flex-col gap-5">
              <p className="text-[14px] text-muted"><time dateTime={first.iso}>{first.date}</time> · {first.minutes} minutes</p>
              <h2 className="title-lg"><Link to={`/journal/${first.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-clay-soft">{first.title}</Link></h2>
              <p className="lead text-muted">{first.summary}</p>
            </div>
          </article>
        </div>
      </section>
      <section aria-label="More articles" className="on-cream py-10 lg:py-20">
        <ul className="wrap">
          {rest.map((a) => (
            <li key={a.slug} className="group relative grid items-center gap-x-12 gap-y-5 border-b border-line py-8 last:border-0 md:grid-cols-[minmax(0,1fr)_220px] lg:grid-cols-[150px_minmax(0,1fr)_280px] lg:py-10">
              <p className="self-start text-[14px] leading-[1.6] text-muted max-lg:hidden"><span className="font-semibold text-accent">{a.kicker}</span><br /><time dateTime={a.iso}>{a.date}</time></p>
              <div className="flex flex-col gap-3">
                <p className="text-[14px] text-muted lg:hidden"><span className="font-semibold text-accent">{a.kicker}</span> · {a.date}</p>
                <h2 className="title-md"><Link to={`/journal/${a.slug}`} className="transition-colors after:absolute after:inset-0 group-hover:text-accent">{a.title}</Link></h2>
                <p className="max-w-150 text-muted">{a.summary}</p>
              </div>
              <Photo name={a.image} alt={a.alt} className="aspect-3/2 max-md:order-first" position="object-[50%_60%]" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
