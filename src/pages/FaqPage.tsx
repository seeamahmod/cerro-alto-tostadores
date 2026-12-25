import { Accordion } from "../components/Accordion";
import { ButtonLink } from "../components/Button";
import { PageHead } from "../components/PageHead";
import { faqGroups } from "../data/faq";

export default function FaqPage() {
  return (
    <>
      <PageHead label="Questions" title="Asked at the bar, answered here">
        <p>These come up every week. If yours is missing, a roaster will answer it.</p>
      </PageHead>
      <div className="on-dark bg-ink pb-20 lg:pb-32">
        <div className="wrap flex flex-col gap-16 lg:gap-24">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="grid gap-x-24 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
              <h2 id={`${g.id}-title`} className="title-md lg:sticky lg:top-28 lg:self-start">{g.title}</h2>
              <Accordion items={g.items} name={g.id} />
            </section>
          ))}
        </div>
      </div>
      <section className="on-cream py-14 lg:py-20">
        <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="title-md max-w-160">Still wondering? Ask us, or come and ask while we pour.</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/contact">Write to us</ButtonLink>
            <ButtonLink to="/visit" look="outline">Visit the bar</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
