import { Accordion } from "../components/Accordion";
import { TextLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";
import { homeFaq } from "../data/faq";

export const Questions = () => (
  <section data-section="10" aria-labelledby="faq-title" className="on-dark section-y bg-ink">
    <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,616px)] lg:gap-16 desk:gap-24">
      <div className="flex max-w-122 flex-col items-start gap-7">
        <Eyebrow className="text-clay">№ 08 · FAQ</Eyebrow>
        <h2 id="faq-title" className="title-lg">Colombian coffee questions, answered</h2>
        <p className="lead text-muted">Can’t find your answer? Our roasters reply to every message, usually the same day.</p>
        <TextLink to="/contact">hola@cerroalto.co</TextLink>
      </div>
      <Accordion items={homeFaq} name="home-faq" openFirst />
    </div>
  </section>
);
