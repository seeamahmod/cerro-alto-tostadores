import { useEffect, useRef, useState } from "react";
import { BagPhoto } from "../components/BagPhoto";
import { Button, ButtonLink, TextLink } from "../components/Button";
import { Chips } from "../components/Chips";
import { ArrowLeft } from "../components/icons";
import { RidgeMark } from "../components/Ridge";
import { match, questions } from "../data/quiz";
import { region } from "../data/regions";
import { addToBag } from "../lib/bag";
import { code } from "../lib/catalogue";
import { cop, metres } from "../lib/money";

function Result({ answers, again }: { answers: number[]; again: () => void }) {
  const [first, ...others] = match(answers);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  return (
    <div className="rise grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
      <BagPhoto coffee={first} />
      <div className="flex flex-col items-start gap-6">
        <p className="eyebrow text-accent">{region(first.region).name} · {metres(first.altitude)}</p>
        <h2 ref={heading} tabIndex={-1} className="title-lg outline-none">You are a {first.name} person</h2>
        <p className="lead text-muted">{first.summary}</p>
        <Chips items={first.notes} />
        <div className="flex flex-wrap gap-3 pt-2 max-sm:w-full max-sm:flex-col">
          <Button onClick={() => addToBag(code.coffee(first.slug))}>Add to bag, {cop(first.price)}</Button>
          <ButtonLink to={`/coffees/${first.slug}`} look="outline">Read about it</ButtonLink>
        </div>
        <div className="mt-4 flex w-full flex-col items-start gap-3 border-t border-line pt-6">
          <p className="text-muted">Close behind</p>
          {others.map((c) => <TextLink key={c.slug} to={`/coffees/${c.slug}`}>{c.name}, {c.notes[0].toLowerCase()} and {c.notes[1].toLowerCase()}</TextLink>)}
        </div>
        <button type="button" onClick={again} className="min-h-11 font-medium text-muted underline underline-offset-4 hover:text-fg">Answer again</button>
      </div>
    </div>
  );
}

export default function TasteQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const question = questions[step];
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current && !done) heading.current?.focus({ preventScroll: true });
  }, [step, done]);

  const go = (next: number[]) => {
    moved.current = true;
    setAnswers(next);
  };

  return (
    <section className="on-dark flex min-h-svh flex-col bg-coffee pt-32 pb-16 lg:pt-44 lg:pb-24">
      <div className="wrap flex flex-1 flex-col gap-10 lg:gap-14">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h1 className="title-md">The 60 second taste quiz</h1>
            <p className="text-muted">{done ? "Five answers later, here is your bag." : "Five questions, no wrong answers and no email at the end."}</p>
          </div>
          <RidgeMark distance={step / questions.length} label={done ? "Summit" : `${step + 1} of ${questions.length}`} className="mb-8 h-14 max-lg:mr-2" />
        </div>
        {done ? (
          <Result answers={answers} again={() => go([])} />
        ) : (
          <div key={question.id} className="rise flex flex-col gap-8 lg:gap-12">
            <h2 ref={heading} tabIndex={-1} className="title-lg outline-none">{question.title}</h2>
            <ul className={`grid gap-3 sm:grid-cols-2 lg:gap-6 ${question.options.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {question.options.map((o, i) => (
                <li key={o.label}>
                  <button type="button" onClick={() => go([...answers, i])} className="group flex h-full w-full flex-col justify-between gap-3 rounded-card border border-line p-5 text-left transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink lg:min-h-60 lg:p-7">
                    <span className="font-display text-[24px] leading-[1.2] lg:text-[30px]">{o.label}</span>
                    <span className="text-muted transition-colors group-hover:text-umber">{o.text}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="min-h-11">
              {step > 0 && (
                <button type="button" onClick={() => go(answers.slice(0, -1))} className="flex min-h-11 items-center gap-2.5 font-medium text-muted hover:text-fg"><ArrowLeft className="size-4" />Previous question</button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
