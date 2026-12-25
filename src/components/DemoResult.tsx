import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "./Button";
import { Check } from "./icons";

type Props = { title: string; children: ReactNode; rows?: [string, string][]; resetLabel?: string; onReset: () => void };

/** What a form shows after it passed the checks. It always says that nothing was sent. */
export function DemoResult({ title, children, rows, resetLabel = "Start again", onReset }: Props) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div ref={box} tabIndex={-1} role="status" className="flex flex-col items-start gap-5 outline-none">
      <span className="grid size-11 place-items-center rounded-full bg-fg/10 text-accent"><Check /></span>
      <h3 className="title-sm">{title}</h3>
      <div className="max-w-130 text-muted">{children}</div>
      {rows && (
        <dl className="w-full border-t border-line">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line py-3">
              <dt className="text-muted">{label}</dt>
              <dd className="min-w-0 text-right font-medium wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="text-[14px] leading-[1.5] text-muted">Demo form: nothing was sent and nothing was saved.</p>
      <Button look="outline" onClick={onReset}>{resetLabel}</Button>
    </div>
  );
}
