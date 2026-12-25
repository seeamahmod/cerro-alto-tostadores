import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

/** Opening of a text led page: label, title and a short introduction beside it. */
export const PageHead = ({ label, title, children }: { label: string; title: string; children?: ReactNode }) => (
  <section className="on-dark head-y bg-ink pb-14 lg:pb-20">
    <div className="wrap grid items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="flex flex-col gap-6">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="title-xl max-w-220">{title}</h1>
      </div>
      {children && <div className="lead text-muted">{children}</div>}
    </div>
  </section>
);
