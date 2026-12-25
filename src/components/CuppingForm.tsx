import { useMemo, useState } from "react";
import { SEATS } from "../data/site";
import { nextSaturdays } from "../lib/saturdays";
import { email, required, useForm } from "../lib/useForm";
import { useHydrated } from "../lib/useHydrated";
import { Button } from "./Button";
import { DemoResult } from "./DemoResult";
import { TextField } from "./fields";

const seatChoices = ["1", "2", "3", "4"];

export function CuppingForm() {
  // The dates depend on today, so they only exist in the browser. The server shows the same frame with empty tiles.
  const hydrated = useHydrated();
  const days = useMemo(() => (hydrated ? nextSaturdays(new Date(), 6) : []), [hydrated]);
  const [seats, setSeats] = useState("1");
  const f = useForm({ date: "", name: "", email: "" }, { date: required("Please choose a Saturday"), name: required("Please add your name"), email });
  const chosen = days.find((d) => d.value === f.values.date);
  const taken = Number(seats);

  if (f.done && chosen)
    return (
      <DemoResult title={`${seats === "1" ? "One seat" : `${seats} seats`}, ${chosen.long}`} resetLabel="Choose another date" onReset={() => { f.reset(); setSeats("1"); }} rows={[["Time", "10:00, about one hour"], ["Name", f.values.name], ["Email", f.values.email], ["Price", "Free"]]}>
        <p>That is how a booking would look. No seat was held, because Cerro Alto is a concept.</p>
      </DemoResult>
    );

  return (
    <form ref={f.form} noValidate onSubmit={f.submit} className="flex flex-col gap-8">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-[14px] leading-none font-medium text-muted">Saturday at 10:00</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 desk:grid-cols-6">
          {days.length === 0
            ? Array.from({ length: 6 }, (_, i) => <span key={i} className="h-21 rounded-card border border-line" />)
            : days.map((d) => (
                <label key={d.value} className={`relative flex h-21 flex-col items-center justify-center gap-1.5 rounded-card border transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${f.values.date === d.value ? "border-cream bg-cream text-ink" : "border-line hover:border-fg/50"}`}>
                  <input type="radio" name="date" value={d.value} aria-label={d.long} checked={f.values.date === d.value} onChange={() => f.set("date", d.value)} className="absolute inset-0 appearance-none opacity-0" />
                  <span className="font-display text-[28px] leading-none">{d.day}</span>
                  <span className="text-[14px] leading-none">{d.month}</span>
                </label>
              ))}
        </div>
        {f.errors.date && <p className="mt-2 text-[14px] text-alert">{f.errors.date}</p>}
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-[14px] leading-none font-medium text-muted">Seats, out of {SEATS}</legend>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex gap-2">
            {seatChoices.map((s) => (
              <label key={s} className={`relative grid size-13 place-items-center rounded-full border font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${seats === s ? "border-cream bg-cream text-ink" : "border-line hover:border-fg/50"}`}>
                <input type="radio" name="seats" value={s} checked={seats === s} onChange={() => setSeats(s)} className="absolute inset-0 appearance-none opacity-0" />
                {s}
              </label>
            ))}
          </div>
          <div aria-hidden="true" className="flex gap-1.5">
            {Array.from({ length: SEATS }, (_, i) => <span key={i} className={`size-2.5 rounded-full transition-colors duration-300 ${i < taken ? "bg-clay" : "bg-fg/16"}`} />)}
          </div>
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" {...f.field("name")} />
        <TextField label="Email" type="email" autoComplete="email" {...f.field("email")} />
      </div>
      <Button type="submit" arrow className="self-start">Book {taken === 1 ? "one seat" : `${taken} seats`}</Button>
    </form>
  );
}
