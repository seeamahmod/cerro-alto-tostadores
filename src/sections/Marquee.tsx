const words = ["Picked only when ripe", "Washed in mountain spring water", "Sun dried for 14 days", "Roasted in Laureles", "Shipped every Thursday"];

const Track = ({ copy }: { copy?: boolean }) => (
  <ul aria-hidden={copy} className="flex shrink-0 items-center gap-8 pr-8 md:gap-10 md:pr-10">
    {words.map((w) => (
      <li key={w} className="flex items-center gap-8 md:gap-10">
        <span className="font-display text-[34px] leading-[1.1] font-light tracking-[-0.02em] whitespace-nowrap italic md:text-[56px]">{w}</span>
        <span aria-hidden="true" className="font-display text-[28px] leading-none font-light text-clay md:text-[40px]">✻</span>
      </li>
    ))}
  </ul>
);

export const Marquee = () => (
  <section data-section="02" aria-label="How we work" className="on-dark overflow-hidden border-y border-cream/14 bg-ink py-7 md:py-9">
    <div className="marquee flex w-max">
      <Track />
      <Track copy />
    </div>
  </section>
);
