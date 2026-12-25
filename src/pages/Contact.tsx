import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { DemoResult } from "../components/DemoResult";
import { SelectField, TextArea, TextField } from "../components/fields";
import { Photo } from "../components/Img";
import { email, required, useForm } from "../lib/useForm";

const topics = ["An order", "Choosing a coffee", "Visiting a farm", "Wholesale", "Something else"];

const ContactForm = () => {
  const f = useForm({ name: "", email: "", topic: "", message: "" }, { name: required("Please add your name"), email, topic: required("Please choose a subject"), message: (v) => (v.trim().length >= 10 ? undefined : "Please write a few words") });
  if (f.done)
    return (
      <DemoResult title={`Got it, ${f.values.name.trim()}`} onReset={f.reset} resetLabel="Write another message" rows={[["Subject", f.values.topic], ["Email", f.values.email]]}>
        <p>A roaster would normally answer the same day. This is a concept, so your message stays in this browser window and disappears when you close it.</p>
      </DemoResult>
    );
  return (
    <form ref={f.form} noValidate onSubmit={f.submit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" {...f.field("name")} />
        <TextField label="Email" type="email" autoComplete="email" {...f.field("email")} />
      </div>
      <SelectField label="Subject" placeholder="What is it about?" options={topics} {...f.field("topic")} />
      <TextArea label="Message" rows={5} {...f.field("message")} />
      <Button type="submit" arrow className="self-start">Send message</Button>
    </form>
  );
};

const Newsletter = () => {
  const f = useForm({ email: "" }, { email });
  if (f.done)
    return (
      <DemoResult title="One letter a month, if this were real" onReset={f.reset} resetLabel="Use another address">
        <p>Your address passed the check and went nowhere.</p>
      </DemoResult>
    );
  return (
    <form ref={f.form} noValidate onSubmit={f.submit} className="flex flex-col gap-5">
      <TextField label="Your email address" type="email" autoComplete="email" {...f.field("email")} />
      <Button type="submit" className="self-start">Get the letter</Button>
    </form>
  );
};

const follow = [
  { name: "Instagram", text: "Drying beds, burnt samples, and whoever is asleep under the packing table." },
  { name: "YouTube", text: "Short films from the farms. The one about Ernesto and the rain is the best thing we ever made." },
];

export default function Contact() {
  return (
    <>
      <section className="on-dark bg-ink pt-32 pb-20 lg:pt-44 lg:pb-32">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-24">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h1 className="title-xl">Write to a roaster</h1>
              <p className="lead max-w-120 text-muted">No tickets and no robots. Whoever is not holding a sack of coffee will answer you.</p>
            </div>
            <dl className="flex flex-col gap-6 border-t border-line pt-8">
              <div><dt className="text-[14px] text-muted">Email</dt><dd className="title-xs mt-1">hola@cerroalto.co</dd></div>
              <div><dt className="text-[14px] text-muted">Bar and roastery</dt><dd className="title-xs mt-1"><Link to="/visit#directions" className="underline decoration-clay decoration-1 underline-offset-6 hover:text-clay-soft">Carrera 76 #33A-18, Laureles, Medellín</Link></dd></div>
              <div><dt className="text-[14px] text-muted">Open</dt><dd className="mt-1">Mon to Sat 7:00 to 19:00, Sun 8:00 to 14:00</dd></div>
            </dl>
            <p className="max-w-120 text-[14px] text-muted">The address, email and profiles belong to a concept brand. Please use the form, which is a demo and sends nothing.</p>
          </div>
          <div className="rounded-card bg-coffee p-6 md:p-10"><ContactForm /></div>
        </div>
      </section>
      <section id="follow" aria-labelledby="follow-title" className="on-cream scroll-mt-10 section-y">
        <div className="wrap grid gap-x-24 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <h2 id="follow-title" className="title-lg">Follow along</h2>
          <ul className="border-t border-line">
            {follow.map((s) => (
              <li key={s.name} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[180px_minmax(0,1fr)]">
                <h3 className="title-md">{s.name}</h3>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
            <li className="pt-6 text-[14px] text-muted">As a concept brand we have no real profiles, so there is nothing to click here. The <Link to="/journal" className="font-semibold text-accent underline underline-offset-4">journal</Link> is real, and so are its recipes.</li>
          </ul>
        </div>
      </section>
      <section id="newsletter" aria-labelledby="newsletter-title" className="on-dark scroll-mt-10 bg-coffee">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-7 px-5 py-14 md:px-8 lg:px-10 lg:py-24 desk:pl-[max(23px,calc((100vw-1320px)/2))]">
            <h2 id="newsletter-title" className="title-lg">A letter when something is ripe</h2>
            <p className="lead max-w-120 text-muted">Once a month: what arrived, who grew it, and one recipe. No countdowns.</p>
            <div className="max-w-120"><Newsletter /></div>
          </div>
          <Photo name="burlap" alt="Open burlap sack full of roasted coffee beans" className="aspect-4/3 rounded-none lg:aspect-auto" position="object-[70%_50%]" />
        </div>
      </section>
    </>
  );
}
