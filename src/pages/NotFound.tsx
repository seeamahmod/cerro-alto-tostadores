import { ButtonLink } from "../components/Button";
import { RidgeMark } from "../components/Ridge";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-svh flex-col justify-between gap-16 bg-ink pt-40 pb-14 lg:pt-52 lg:pb-20">
      <div className="wrap flex flex-col items-start gap-7">
        <p className="eyebrow text-accent">Page not found</p>
        <h1 className="title-xl max-w-220">You walked past the last farm</h1>
        <p className="lead max-w-140 text-muted">There is nothing at this address except fog and a good view. The path back is short.</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/">Back to the start</ButtonLink>
          <ButtonLink to="/coffees" look="outline">See the coffees</ButtonLink>
        </div>
      </div>
      <div className="wrap"><RidgeMark distance={1} label="404 m too far" className="h-32 max-lg:mr-3 lg:h-48" /></div>
    </section>
  );
}
