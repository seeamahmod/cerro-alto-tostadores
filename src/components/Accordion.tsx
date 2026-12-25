import type { Faq } from "../data/faq";
import { Minus, Plus } from "./icons";

/** Native details elements: they open without JavaScript and the answers stay searchable. */
export const Accordion = ({ items, name, openFirst, level: Heading = "h3" }: { items: Faq[]; name: string; openFirst?: boolean; level?: "h2" | "h3" }) => (
  <div className="border-t border-line">
    {items.map((item, i) => (
      <details key={item.q} name={name} open={openFirst && i === 0} className="group border-b border-line">
        <summary className="flex list-none items-center gap-6 py-7 transition-colors hover:text-accent">
          <Heading className="title-xs flex-1">{item.q}</Heading>
          <Plus strokeWidth={1.1} className="size-6 shrink-0 group-open:hidden" />
          <Minus strokeWidth={1.1} className="hidden size-6 shrink-0 text-clay group-open:block" />
        </summary>
        <p className="-mt-3 pb-7 leading-[1.6] text-muted">{item.a}</p>
      </details>
    ))}
  </div>
);
