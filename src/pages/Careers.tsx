import { useState } from "react";
import { Button } from "../components/Button";
import { DemoResult } from "../components/DemoResult";
import { SelectField, TextArea, TextField } from "../components/fields";
import { Photo } from "../components/Img";
import { jobs } from "../data/careers";
import { email, required, useForm } from "../lib/useForm";

export default function Careers() {
  const f = useForm({ role: "", name: "", email: "", note: "" }, { role: required("Please choose a role"), name: required("Please add your name"), email, note: (v) => (v.trim().length >= 20 ? undefined : "Two sentences are enough, but we do need them") });
  const [open, setOpen] = useState<string | null>(jobs[0].id);
  const apply = (title: string) => {
    f.reset();
    f.set("role", title);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <section className="on-dark head-y bg-ink pb-14 lg:pb-24">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-24">
          <div className="flex flex-col gap-7">
            <h1 className="title-xl">Work with people who smell of coffee</h1>
            <p className="lead max-w-140 text-muted">We are nineteen people, most of them in one room. We agree pay before the trial day, everyone tastes on Saturdays, and Sunday closes at two.</p>
          </div>
          <Photo name="pourbar" alt="Barista pouring water over a filter at a dark wooden bar" priority still className="aspect-4/3" />
        </div>
      </section>
      <section aria-labelledby="jobs-title" className="on-cream section-y">
        <div className="wrap flex flex-col gap-10">
          <h2 id="jobs-title" className="title-lg">Three open jobs</h2>
          <ul className="border-t border-line">
            {jobs.map((j) => {
              const on = open === j.id;
              return (
                <li key={j.id} className="border-b border-line">
                  <h3>
                    <button type="button" aria-expanded={on} aria-controls={`job-${j.id}`} onClick={() => setOpen(on ? null : j.id)} className="group grid w-full gap-x-8 gap-y-2 py-7 text-left md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_64px] md:items-baseline">
                      <span className="title-md transition-colors group-hover:text-accent">{j.title}</span>
                      <span className="text-muted">{j.place}</span>
                      <span className="font-semibold text-accent underline md:text-right underline-offset-4">{on ? "Close" : "Details"}</span>
                    </button>
                  </h3>
                  <div id={`job-${j.id}`} hidden={!on} className="grid gap-x-8 gap-y-6 pb-9 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_64px]">
                    <div className="flex max-w-140 flex-col items-start gap-5">
                      <p className="lead">{j.text}</p>
                      <p className="text-muted">{j.hours}</p>
                      <Button onClick={() => apply(j.title)}>Say hello</Button>
                    </div>
                    <ul className="flex flex-col gap-3">{j.need.map((n) => <li key={n} className="border-t border-line pt-3 text-muted">{n}</li>)}</ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section id="apply" aria-labelledby="apply-title" className="on-dark section-y bg-ink">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-24">
          <div className="flex flex-col gap-6">
            <h2 id="apply-title" className="title-lg">No letter, no template</h2>
            <p className="lead max-w-120 text-muted">Tell us the last thing you got really good at. It does not have to be coffee.</p>
          </div>
          <div className="rounded-card bg-coffee p-6 md:p-10">
            {f.done ? (
              <DemoResult title={`Nice to meet you, ${f.values.name.trim()}`} onReset={f.reset} rows={[["Role", f.values.role], ["Email", f.values.email]]}>
                <p>With a real team behind this page, someone would write back within a week, also when the answer is no.</p>
              </DemoResult>
            ) : (
              <form ref={f.form} noValidate onSubmit={f.submit} className="flex flex-col gap-5">
                <SelectField label="Role" placeholder="Choose a role" options={[...jobs.map((j) => j.title), "Something else"]} {...f.field("role")} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Your name" autoComplete="name" {...f.field("name")} />
                  <TextField label="Email" type="email" autoComplete="email" {...f.field("email")} />
                </div>
                <TextArea label="What did you get good at?" {...f.field("note")} />
                <Button type="submit" arrow className="self-start">Send to the team</Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
