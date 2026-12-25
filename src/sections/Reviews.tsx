import { Eyebrow } from "../components/Eyebrow";

const reviews = [
  { name: "Camila Rojas", role: "Owner, Tinto Lento Café, Bogotá", initials: "CR", text: "We switched our house espresso to El Mirador last March. Regulars noticed in a week, and our milk drinks have never tasted this sweet." },
  { name: "Andrés Pineda", role: "Home brewer, Cali", initials: "AP", text: "The bag arrived five days after roasting with the farmer’s name on the label. La Esperanza is now the only coffee I brew at home." },
  { name: "Sofía Herrera", role: "Head barista, Casa Guadua, Pereira", initials: "SH", text: "Their team came to our bar, dialled in three recipes with us and trained two new baristas for free. Real partners." },
];

export const Reviews = () => (
  <section data-section="09" aria-labelledby="reviews-title" className="on-dark section-y bg-coffee">
    <div className="wrap flex flex-col gap-12 lg:gap-16">
      <div className="mx-auto flex max-w-190 flex-col items-center gap-6 text-center">
        <Eyebrow className="text-clay">№ 07 · Reviews</Eyebrow>
        <h2 id="reviews-title" className="title-lg">What cafés and home brewers say about our coffee</h2>
      </div>
      <ul data-stagger className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.name} className="md:max-lg:last:col-span-2">
            <figure className="flex h-full flex-col gap-6 border-t border-cream/20 pt-8">
              <span aria-hidden="true" className="h-9.5 font-display text-[64px] leading-[0.6] font-light text-clay">“</span>
              <blockquote className="font-display text-[22px] leading-[1.4] font-light lg:text-[24px]">{r.text}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3.5">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-cream/10 text-[14px] leading-none font-semibold">{r.initials}</span>
                <span className="flex flex-col gap-1">
                  <span className="leading-[1.2] font-semibold">{r.name}</span>
                  <span className="text-[14px] leading-[1.4] text-muted">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
