import { Link, useParams } from "react-router-dom";
import { BackLink } from "../components/BackLink";
import { ButtonLink } from "../components/Button";
import { Photo } from "../components/Img";
import { article, articles, type Block } from "../data/journal";
import NotFound from "./NotFound";

const Part = ({ block }: { block: Block }) => {
  if ("h" in block) return <h2 className="title-md mt-6">{block.h}</h2>;
  if ("quote" in block) return <blockquote className="my-4 border-l border-clay pl-6 font-display text-[24px] leading-[1.35] font-light italic lg:-ml-16 lg:pl-16 lg:text-[32px]">{block.quote}</blockquote>;
  if ("list" in block) return <ul className="flex flex-col gap-3">{block.list.map((l) => <li key={l} className="flex gap-4 before:mt-3 before:size-1.5 before:shrink-0 before:rounded-full before:bg-clay">{l}</li>)}</ul>;
  return <p>{block.p}</p>;
};

export default function JournalArticle() {
  const a = article(useParams().slug ?? "");
  if (!a) return <NotFound />;
  const more = [1, 2].map((n) => articles[(articles.indexOf(a) + n) % articles.length]);
  return (
    <>
      <article className="on-cream">
        <header className="on-dark bg-ink pt-28 lg:pt-36">
          <div className="wrap flex flex-col gap-6 pb-12 lg:pb-16">
            <BackLink to="/journal">Journal</BackLink>
            <h1 className="title-xl max-w-240">{a.title}</h1>
            <p className="text-muted">{a.kicker} · <time dateTime={a.iso}>{a.date}</time> · By {a.author} · {a.minutes} minutes</p>
          </div>
        </header>
        <div className="relative before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-ink">
          <div className="wrap relative"><Photo name={a.image} alt={a.alt} priority drift={0.7} className="aspect-4/3 md:aspect-2/1" position="object-[50%_60%]" /></div>
        </div>
        <div className="wrap py-12 lg:py-20">
          <div className="mx-auto flex max-w-170 flex-col gap-6 text-[18px] leading-[1.7]">
            <p className="font-display text-[24px] leading-[1.4] font-light lg:text-[28px]">{a.summary}</p>
            {a.body.map((b, i) => <Part key={i} block={b} />)}
            <ButtonLink to={a.next.to} arrow className="mt-6 self-start">{a.next.label}</ButtonLink>
          </div>
        </div>
      </article>
      <section aria-labelledby="more-title" className="on-dark bg-coffee py-14 lg:py-24">
        <div className="wrap flex flex-col gap-8">
          <h2 id="more-title" className="title-md">Keep reading</h2>
          <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
            {more.map((m) => (
              <li key={m.slug} className="group relative flex flex-col gap-4">
                <Photo name={m.image} alt={m.alt} className="aspect-2/1" position="object-[50%_60%]" />
                <h3 className="title-sm"><Link to={`/journal/${m.slug}`} className="after:absolute after:inset-0 group-hover:text-clay-soft">{m.title}</Link></h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
