import { email, useForm } from "../lib/useForm";
import { Button, ButtonLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";
import { Photo } from "../components/Img";

export function ClubCta() {
  const f = useForm({ email: "" }, { email });
  const { error, ...field } = f.field("email");
  return (
    <section data-section="11" aria-labelledby="club-title" className="on-dark bg-ink pb-19 md:pb-25 lg:pb-32">
      <div className="wrap">
        <div data-reveal className="on-clay grid overflow-hidden rounded-card lg:grid-cols-[488px_minmax(0,1fr)]">
          <Photo name="cup" alt="Black coffee in a clay mug next to coffee leaves" className="aspect-4/3 rounded-none lg:aspect-auto" />
          <div className="flex flex-col gap-6 p-6 py-10 md:p-12 lg:px-16 lg:py-18">
            <Eyebrow>Cerro Alto Club</Eyebrow>
            <h2 id="club-title" className="max-w-146 font-display text-[clamp(2.125rem,1.5rem+2.4vw,3.5rem)] leading-[1.04] font-light tracking-[-0.02em]">Fresh Colombian coffee every month, 15% off every bag</h2>
            <p className="lead max-w-146 text-ink/80">Pick your roast and grind, choose 1, 2 or 4 bags a month, and pause or cancel any time. Your first delivery ships this Thursday.</p>
            {f.done ? (
              <div role="status" className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                <p className="max-w-90 font-medium">Looks right. This is a demo form, so nothing was sent. Your plan starts here:</p>
                <ButtonLink to="/coffee-club" look="light" arrow>Build your plan</ButtonLink>
              </div>
            ) : (
              <form ref={f.form} noValidate onSubmit={f.submit} className="flex max-w-146 flex-wrap gap-3 pt-2">
                <div className="min-w-0 flex-[1_1_260px]">
                  <input type="email" aria-label="Your email address" placeholder="Your email address" autoComplete="email" aria-invalid={error ? true : undefined} aria-describedby={error ? "club-error" : undefined} className="h-13 w-full rounded-card border border-line bg-ink/8 px-4 placeholder:text-ink/70 focus:border-ink focus:outline-none" {...field} />
                  {error && <p id="club-error" className="mt-2 text-[14px] leading-[1.4] font-medium">{error}</p>}
                </div>
                <Button type="submit" look="light" arrow className="max-sm:w-full">Join the coffee club</Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
